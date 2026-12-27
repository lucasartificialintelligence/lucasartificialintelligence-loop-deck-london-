-- Loop Deck: London English. Run once in the Supabase SQL editor.

-- Lessons published from /studio. The built-in lessons live in the code; a published one with the same id replaces it.
create table if not exists lessons (
  id text primary key,
  module int not null,
  script jsonb not null,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Recorded stems: one audio file per segment, in the "stems" storage bucket.
create table if not exists stems (
  lesson_id text not null,
  segment_id text not null,
  voice text not null,
  path text not null,
  created_at timestamptz not null default now(),
  primary key (lesson_id, segment_id)
);

-- Pronunciation attempts, only when a learner turns on "share my scores to improve the course".
-- Numbers and the recognised text only: never audio, never a name. device_id is a random id made on the phone.
create table if not exists attempts (
  id bigint generated always as identity primary key,
  device_id uuid not null,
  lesson_id text not null,
  segment_id text not null,
  scores jsonb not null,
  timing jsonb not null,
  flags jsonb not null default '[]',
  engine text not null default 'device',
  created_at timestamptz not null default now()
);

-- "Where did you get lost?": the segment a learner tapped at the end of a lesson, if they share scores. Nothing else.
create table if not exists lost (
  id bigint generated always as identity primary key,
  device_id uuid not null,
  lesson_id text not null,
  segment_id text not null,
  created_at timestamptz not null default now()
);

-- What each shared attempt was (prompt, street, decode, rhythm…), for the calibration page. Added later: safe to re-run.
alter table attempts add column if not exists kind text;

-- Microphone / recognition error codes (no audio, no words), and bug reports, for learners who share.
create table if not exists errors (
  id bigint generated always as identity primary key,
  device_id uuid not null,
  code text not null,
  browser text not null,
  lesson_id text not null,
  created_at timestamptz not null default now()
);
create table if not exists reports (
  id bigint generated always as identity primary key,
  text text not null,
  lesson_id text,
  segment_id text,
  score int,
  browser text,
  created_at timestamptz not null default now()
);

-- Every studio save, so a lesson can be rolled back. Server only (no public policy).
create table if not exists lesson_versions (
  id bigserial primary key,
  lesson_id text not null,
  script jsonb not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists lesson_versions_lesson on lesson_versions (lesson_id, created_at desc);

-- "Which phrase do you want to learn?": the request only (no name, no contact). Server only.
create table if not exists phrase_requests (
  id bigserial primary key,
  text text not null,
  context text,
  created_at timestamptz not null default now()
);

-- Fast insights and calibration as attempts grow.
create index if not exists attempts_lesson_segment on attempts (lesson_id, segment_id);
create index if not exists attempts_created on attempts (created_at desc);
create index if not exists attempts_device on attempts (device_id);
create index if not exists stems_lesson on stems (lesson_id);
create index if not exists lost_lesson on lost (lesson_id, segment_id);

alter table lessons enable row level security;
alter table stems enable row level security;
alter table attempts enable row level security;
alter table lost enable row level security;
alter table errors enable row level security;
alter table reports enable row level security;
alter table lesson_versions enable row level security;
alter table phrase_requests enable row level security;

-- Anyone may read published lessons and stems; only the server (service role, behind the studio PIN) writes them.
drop policy if exists "lessons: read published" on lessons;
create policy "lessons: read published" on lessons for select using (published);
drop policy if exists "stems: read" on stems;
create policy "stems: read" on stems for select using (true);
-- Attempts are written by the server only; nobody reads them back through the public key.

insert into storage.buckets (id, name, public) values ('stems', 'stems', true) on conflict (id) do nothing;

-- Retention: shared attempts, lost points and error codes older than 180 days are deleted. Run by hand, or schedule it
-- with pg_cron where it's enabled:  select cron.schedule('loopdeck-retention', '0 3 * * *', 'select loopdeck_retention()');
create or replace function loopdeck_retention() returns void language sql as $$
  delete from attempts where created_at < now() - interval '180 days';
  delete from lost where created_at < now() - interval '180 days';
  delete from errors where created_at < now() - interval '180 days';
  delete from phrase_requests where created_at < now() - interval '365 days';
$$;

-- ─── Payments (19 Dec): licence keys without accounts. Off until PAYMENTS_ON=1 and Stripe's keys are set. ───────────
-- No names, emails or passwords: Stripe keeps the receipt. Only a hash of each key is kept, never the key itself
-- (except a tutor's pupil seat codes, which the tutor needs to see, and a just-bought key for 48 hours so the buyer can
-- collect it). Devices are random ids made for licences only, not the id used for shared scores.
create table if not exists licences (
  key_hash text primary key,
  kind text not null check (kind in ('solo', 'cohort_admin', 'student_voucher')),
  packs text[] not null default '{}',
  credits integer not null default 0 check (credits >= 0),
  max_devices integer not null default 3,
  devices text[] not null default '{}',
  voucher_codes text[],
  parent_hash text references licences (key_hash) on delete cascade,
  stripe_session text unique,
  revoked boolean not null default false,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists licences_parent on licences (parent_hash);
create table if not exists licence_claims (session_id text primary key, keys jsonb not null, created_at timestamptz not null default now());
create table if not exists stripe_events (id text primary key, created_at timestamptz not null default now());
alter table licences enable row level security;
alter table licence_claims enable row level security;
alter table stripe_events enable row level security;
-- No policies: only the server (service role) reads or writes these.

-- Use a key on a device, atomically: a device already on the key is fine; a new one only if there's room.
create or replace function activate_licence(p_hash text, p_device text) returns setof licences language sql as $$
  update licences set devices = case when p_device = any(devices) then devices else array_append(devices, p_device) end
  where key_hash = p_hash and not revoked and (expires_at is null or expires_at > now())
    and (p_device = any(devices) or coalesce(array_length(devices, 1), 0) < max_devices)
  returning *;
$$;
-- Spend credits, atomically: only from a device on the key, never below zero. Returns what's left, or null.
create or replace function debit_credits(p_hash text, p_device text, p_n integer) returns integer language sql as $$
  update licences set credits = credits - p_n
  where key_hash = p_hash and not revoked and (expires_at is null or expires_at > now())
    and p_device = any(devices) and credits >= p_n
  returning credits;
$$;
-- Add credits (a top-up, or a refund when an AI call failed). Returns the new total, or null if there's no such key.
create or replace function add_credits(p_hash text, p_n integer) returns integer language sql as $$
  update licences set credits = credits + p_n where key_hash = p_hash returning credits;
$$;
-- Free this device's slot ("Remove this device" on /unlock, when changing phone). Returns false if it wasn't on the key.
create or replace function release_device(p_hash text, p_device text) returns boolean language sql as $$
  with u as (update licences set devices = array_remove(devices, p_device) where key_hash = p_hash and p_device = any(devices) returning 1)
  select exists (select 1 from u);
$$;
-- Refund or chargeback: update licences set revoked = true where stripe_session = '<cs_…>';

-- School pilot requests (27 Dec). A school contact asks for a free pilot term: their role, the school's size band,
-- the course, the term and a work email to reply to. Never anything about a pupil. Only the server (service role,
-- behind the studio PIN) reads it; delete a request once the pilot is answered.
create table if not exists pilot_requests (
  id bigserial primary key,
  role text not null,
  size text not null,
  course text not null,
  term text not null,
  email text not null,
  note text,
  created_at timestamptz not null default now()
);
alter table pilot_requests enable row level security;
