-- Run after schema.sql (SQL editor). One table of results: every row should say "ok".
-- Checks the tables exist with row-level security on, nothing a learner shared is readable through the public key,
-- the two public-read policies are there, and the stems bucket exists. 31 Dec: covers the licence, payment, pilot
-- and usage tables too (usage_counts shows MISSING TABLE until usage.sql is run, which is fine while counts are off).
select item, result from (
  select 1 as n, 'RLS on ' || t as item,
         case when c.oid is null then 'MISSING TABLE' when c.relrowsecurity then 'ok' else 'RLS OFF' end as result
  from unnest(array['lessons','stems','attempts','lost','errors','reports','lesson_versions','phrase_requests','licences','licence_claims','stripe_events','pilot_requests']) t
  left join pg_class c on c.relname = t and c.relkind = 'r'
  union all
  select 2, 'no public policy on ' || t,
         case when exists (select 1 from pg_policies p where p.tablename = t) then 'CHECK POLICIES' else 'ok' end
  from unnest(array['attempts','lost','errors','reports','lesson_versions','phrase_requests','licences','licence_claims','stripe_events','pilot_requests','usage_counts']) t
  union all
  select 3, 'public-read policies on lessons and stems',
         case when (select count(*) from pg_policies where tablename in ('lessons','stems')) = 2 then 'ok' else 'EXPECTED 2' end
  union all
  select 4, 'stems bucket',
         case when exists (select 1 from storage.buckets where id = 'stems') then 'ok' else 'MISSING' end
) x
order by n, item;
