-- Run after schema.sql (SQL editor). Every row should say "ok". Checks the tables exist, RLS is on everywhere, and the
-- public (anon) role can read published lessons and stems but nothing a learner shared.
select t as table_name, case when c.relrowsecurity then 'ok' else 'RLS OFF' end as rls
from unnest(array['lessons','stems','attempts','lost','errors','reports','lesson_versions','phrase_requests']) t
left join pg_class c on c.relname = t
order by 1;

-- RLS is on and these tables have no policies at all, so the public key reads nothing from them.
select 'no public policy on ' || t as check,
       case when exists (select 1 from pg_policies p where p.tablename = t) then 'CHECK POLICIES' else 'ok' end as result
from unnest(array['attempts','lost','errors','reports','lesson_versions','phrase_requests']) t;

select 'policies on lessons and stems' as check, count(*)::text || ' found (expect 2)' as result from pg_policies where tablename in ('lessons','stems');

select 'stems bucket' as check, case when exists (select 1 from storage.buckets where id = 'stems') then 'ok' else 'MISSING' end as result;
