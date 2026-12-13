-- Run in a dedicated Supabase project. Public pseudonyms only; not suitable for grading.
create table if not exists public.travici_mise_first (
  nickname_key text primary key check (char_length(nickname_key) between 1 and 30 and nickname_key = lower(btrim(nickname_key))),
  nickname text not null check (char_length(nickname) between 1 and 30 and lower(btrim(nickname)) = nickname_key),
  score integer not null check (score between 0 and 3000 and score % 20 = 0),
  seconds integer not null check (seconds between 0 and 604800),
  attempt_id text not null unique check (char_length(attempt_id) between 1 and 80)
);
alter table public.travici_mise_first enable row level security;
revoke all on public.travici_mise_first from anon, authenticated;
grant select, insert on public.travici_mise_first to anon, authenticated;
drop policy if exists "Read first scores" on public.travici_mise_first;
create policy "Read first scores" on public.travici_mise_first for select to anon, authenticated using (true);
drop policy if exists "Insert first scores" on public.travici_mise_first;
create policy "Insert first scores" on public.travici_mise_first for insert to anon, authenticated with check (true);
-- No update or delete permissions/policies. Conflict on nickname_key must be ignored.
-- Set project URL and public publishable (or legacy anon) key in leaderboard-config.js.
