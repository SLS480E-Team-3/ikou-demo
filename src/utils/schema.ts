export type QuestsProps = {
    questId?: number,
    islandId?: number,
    title?: string,
    rewardPoints?: number,
    kana?: string | null, // column: **none** -> **kana**, mechanism: the kana this quest trains; the island NPC with the same kana offers it

    type?: 'A' | 'B',
    rounds?: QuestRound[],
}
// quest definition, same for every user -> one row in `quests`.
// questLogic removed: a column holds data, not functions. Clear checking
// runs server-side (Server Action keyed by questId) so answers never
// reach the browser

export type QuestChoice = {
    label: string,
    reveal: string,
}

export type QuestRound = {
    prompt: string,
    choices: QuestChoice[],
    answer: number,
}
// quest content for the multiple-choice rounds in .okf/architecture/quests-and-levelup.md.
// type A = one round per hiragana, choices are romaji; type B = one round
// for the whole word, choices are English meanings. label is the choice
// text, reveal is the kana/Japanese shown next to it after a correct answer
// (e.g. `ku: く`); answer is the index into choices. type and rounds are
// TS-only fields written in src/components/Game/islands/quests/ files, not
// db columns, so QUESTS_SQL is unchanged

// UserQuestProps: **per-user quest row** -> **removed**, reason: auth removed

export const QUESTS_SQL = `
create table quests (
  id            bigint generated always as identity primary key,
  island_id     bigint not null references islands(id),
  title         text not null,
  reward_points int  not null default 0,
  kana          text
);
` // sql: **+ user_quests table** -> **quests only**, reason: auth removed, mechanism: cleared quests live in the browser (utils/progress.ts)
// snake_case columns (Postgres convention) map to the camelCase types
// above. Run in the Supabase SQL editor after the islands table exists
// (island_id references it)

export const QUESTS_RLS_SQL = `
alter table quests enable row level security;
` // sql: **+ signed-in read policies, user_quests** -> **RLS on, no policies**, reason: auth removed, mechanism: only the server's admin client (bypasses RLS) reads quests
// RLS on with no policies = the browser's keys can't read or write
// anything; the server reads with the service-role client
// (SUPABASE_SECRET_KEY, server-only), which bypasses RLS. Run after
// QUESTS_SQL

// ===========================================================================
// ===========================================================================
//                                  QUEST
// ===========================================================================
// ===========================================================================

// Planning about 5,6 Islands
export type IslandProps = {
    islandId?: number,
    islandName?: string,
    islandThreshHold?: number,
    sortOrder?: number,

    quests?: QuestsProps[]
}
// island definition, same for every user -> one row in `islands`.
// quests is filled by joining `quests` on island_id, not stored here.
// Size and world objects (trees, rocks, quest NPC spots) are NOT in the
// db: they live in map files under src/components/Game/islands/ (e.g.
// island_1.ts, a PlacedObject[] resolved against the catalog in
// Object/objects.ts), matched to this row by islandId via ISLAND_MAPS. Layout is the same for everyone and rarely changes, so files
// keep it versioned in git and editable without SQL; quest spots in the
// map reference questId instead of copying quest data

// UserIslandProps: **per-user island row** -> **removed**, reason: auth removed

export const ISLANDS_SQL = `
create table islands (
  id             bigint generated always as identity primary key,
  name           text not null,
  threshold      int  not null default 0,
  sort_order     int  not null unique
);
` // sql: **+ user_islands table** -> **islands only**, reason: auth removed, mechanism: every island is open
// sort_order is unique so two islands can't claim the same slot in the
// island list. Run this BEFORE QUESTS_SQL, since quests.island_id references
// islands

export const ISLANDS_RLS_SQL = `
alter table islands enable row level security;
` // sql: **+ signed-in read policies, user_islands** -> **RLS on, no policies**, reason: auth removed, mechanism: same as QUESTS_RLS_SQL
// same as QUESTS_RLS_SQL. Run after ISLANDS_SQL

export const FIRST_ISLAND_SEED_SQL = `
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
`
// starter data, not schema: the island every player begins on (lowest
// sort_order, threshold 0 = open from the start) plus two placeholder
// quests so the island page has links to tap. id is left to the identity
// column, and quests find the island by sort_order instead of assuming
// id 1. Safe to re-run: the unique sort_order and the not-exists check
// skip rows already there. Run after ISLANDS_SQL, ISLANDS_RLS_SQL and QUESTS_SQL

// ===========================================================================
// ===========================================================================
//                                  ISLAND
// ===========================================================================
// ===========================================================================

export type UserProps = {
    name?: string,
    color?: string,
}
// the player's name tag and body color (playerRenderer, players.ts).
// TS-only: there are no accounts, so no profiles table backs it
// type: **profile row (id, userName, createdAt, island) + USERS_SQL,
// SIGNUP_TRIGGER_SQL, PROFILE_LAST_ISLAND_SQL, USERS_RLS_SQL,
// LOGIN_LOOKUP_SQL** -> **name and color only, SQL removed**, reason: auth
// removed, mechanism: progress lives in the browser (utils/progress.ts);
// docs/sql/SQL-query.md has the drop for the old tables

// ===========================================================================
// ===========================================================================
//                                  USER
// ===========================================================================
// ===========================================================================