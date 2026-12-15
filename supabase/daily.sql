-- Nachtlicht: Tagesbestenliste für das tägliche Zimmer
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen (zusätzlich zu schema.sql).
-- Lesen darf jeder. Schreiben nur über submit_daily(); pro Name und Tag bleibt nur der beste Versuch.

create table if not exists public.daily_scores (
  id bigint generated always as identity primary key,
  day date not null,
  name text not null check (char_length(name) between 1 and 20),
  won boolean not null default false,                       -- alle Wellen geschafft
  wave int not null check (wave between 0 and 12),          -- erreichte Welle
  ruhe int not null check (ruhe between 0 and 60),          -- übrige Ruhe
  killed int not null check (killed between 0 and 5000),
  created_at timestamptz not null default now()
);

alter table public.daily_scores enable row level security;
grant select on public.daily_scores to anon, authenticated;
drop policy if exists "alle lesen" on public.daily_scores;
create policy "alle lesen" on public.daily_scores for select using (true);
create index if not exists daily_rank on public.daily_scores (day, won desc, wave desc, ruhe desc, killed desc);

create or replace function public.submit_daily(p_day date, p_name text, p_won boolean, p_wave int, p_ruhe int, p_killed int)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  n text := left(trim(regexp_replace(p_name, '[[:cntrl:]]', '', 'g')), 20);
  today date := (now() at time zone 'utc')::date;
  old record;
begin
  if n = '' then raise exception 'Name fehlt'; end if;
  if p_day < today - 1 or p_day > today + 1 then raise exception 'falscher Tag'; end if;
  if exists (select 1 from daily_scores where name = n and created_at > now() - interval '20 seconds') then
    raise exception 'zu schnell';
  end if;
  select * into old from daily_scores where day = p_day and name = n;
  if found then
    if (old.won::int, old.wave, old.ruhe, old.killed) >= (p_won::int, p_wave, p_ruhe, p_killed) then return; end if;
    delete from daily_scores where id = old.id;
  end if;
  insert into daily_scores (day, name, won, wave, ruhe, killed) values (p_day, n, p_won, p_wave, p_ruhe, p_killed);
end
$$;

revoke all on function public.submit_daily(date, text, boolean, int, int, int) from public;
grant execute on function public.submit_daily(date, text, boolean, int, int, int) to anon, authenticated;
