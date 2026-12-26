-- Usage counts (26 Dec, #49). Run only if the owner switches usage counts on. One row per page view: the page and the
-- day, nothing else. Read it as daily totals with the view below.
create table if not exists usage_counts (
  id bigserial primary key,
  page text not null,
  day date not null default current_date
);
alter table usage_counts enable row level security;
create or replace view usage_daily as select day, page, count(*) as views from usage_counts group by day, page order by day desc, views desc;
