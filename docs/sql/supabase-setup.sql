-- Full Supabase setup for a fresh ikou-demo project, in run order.
-- Built from src/utils/schema.ts (*_SQL) and docs/sql/SQL-query.md. Island 3 particle quests are left out (not in the demo).
-- No accounts (auth removed 2026-11-30, account tables dropped 2026-12-09): no profiles / user_* tables,
-- signup trigger or login lookup. RLS is on with no policies; only the server's secret-key client reads.
begin;

-- ISLANDS_SQL
create table islands (
  id             bigint generated always as identity primary key,
  name           text not null,
  threshold      int  not null default 0,
  sort_order     int  not null unique
);

-- ISLANDS_RLS_SQL
alter table islands enable row level security;

-- QUESTS_SQL
create table quests (
  id            bigint generated always as identity primary key,
  island_id     bigint not null references islands(id),
  title         text not null,
  reward_points int  not null default 0,
  kana          text
);

-- QUESTS_RLS_SQL
alter table quests enable row level security;

-- FIRST_ISLAND_SEED_SQL
insert into islands (name, threshold, sort_order)
values ('Hajime Island', 0, 1)
on conflict (sort_order) do nothing;

insert into quests (island_id, title, reward_points)
select i.id, q.title, q.reward_points
from islands i
cross join (values
  ('Hiragana: a i u e o', 10),
  ('Greetings: konnichiwa', 10)
) as q(title, reward_points)
where i.sort_order = 1
  and not exists (select 1 from quests where quests.island_id = i.id and quests.title = q.title);

-- docs/sql/SQL-query.md: kana quests (the kana column is already in QUESTS_SQL)
update quests set kana = 'あ' where island_id = 1 and kana is null;
insert into quests (island_id, title, reward_points, kana)
select 1, k, (select reward_points from quests where island_id = 1 and kana = 'あ' limit 1), k
from unnest(array['い','う','え','お','か','き','く','け','こ','さ','し','す','せ','そ','た','ち','つ','て','と']) as k;

-- docs/sql/SQL-query.md: island editor (Issue #1)
alter table quests add column if not exists level text;
alter table quests add column if not exists quest_type text;
alter table quests add column if not exists target jsonb;
insert into storage.buckets (id, name, public) values
  ('island-editor', 'island-editor', false),
  ('sprites', 'sprites', true)
on conflict (id) do nothing;

-- docs/sql/SQL-query.md: quest timer (IslandEditor "timer" field; null = the quest's default)
alter table quests add column if not exists timer_ms integer;

commit;

-- Islands 2–5 (ikko-vision.pdf): maps + NPCs, placeholder quests
-- The code keys maps by islands.id, so on a fresh project ids 2–5 must match sort_order 2–5.
-- threshold = points needed on the previous island: island 1 has 21 quests (210 points), islands 2–4 have 5 placeholders (50).
insert into islands (name, threshold, sort_order) values
  ('Kosoado Meadow', 100, 2),
  ('Forest Island', 50, 3),
  ('Port Town', 50, 4),
  ('Boss Island', 50, 5)
on conflict (sort_order) do nothing;

-- placeholder quests: one per island NPC (kana あ–お), run as the dodge quest
-- until each island's real quests are planned in its "Island X" GitHub issue; delete these then
insert into quests (island_id, title, reward_points, kana)
select i.id, 'Island ' || i.sort_order || ' placeholder: ' || k.kana, 10, k.kana
from islands i
cross join unnest(array['あ','い','う','え','お']) as k(kana)
where i.sort_order between 2 and 5
  and not exists (select 1 from quests q where q.island_id = i.id and q.kana = k.kana);
