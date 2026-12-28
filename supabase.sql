create table public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}',
  stamp bigint not null default 0
);
alter table public.user_data enable row level security;
revoke all on public.user_data from anon;
revoke all on public.user_data from authenticated;
grant select, insert, update on public.user_data to authenticated;
create policy "own row" on public.user_data for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
