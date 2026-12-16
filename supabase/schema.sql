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
