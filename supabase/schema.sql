-- Nachtlicht: Bestenliste
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen.
-- Lesen darf jeder. Schreiben geht nur über submit_score(), das grobe Unsinnswerte und Spam abfängt.

create table if not exists public.scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 20),
  nights int not null check (nights between 0 and 500),     -- überstandene Nächte
  wave int not null check (wave between 0 and 10),          -- erreichte Welle in der Nacht danach
  killed int not null check (killed >= 0),
  leaked int not null check (leaked >= 0),
  finished boolean not null default false,                  -- Nacht 15 geschafft
  created_at timestamptz not null default now()
);

alter table public.scores enable row level security;

-- Neuere Supabase-Projekte geben der Data API keine Rechte von selbst: Lesen ausdrücklich erlauben (Schreiben nicht).
grant select on public.scores to anon, authenticated;

drop policy if exists "alle lesen" on public.scores;
create policy "alle lesen" on public.scores for select using (true);

create index if not exists scores_rank on public.scores (nights desc, wave desc, leaked asc);

create or replace function public.submit_score(p_name text, p_nights int, p_wave int, p_killed int, p_leaked int)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  n text := left(trim(regexp_replace(p_name, '[[:cntrl:]]', '', 'g')), 20);
begin
  if n = '' then raise exception 'Name fehlt'; end if;
  if p_killed > (p_nights + 1) * 600 then raise exception 'unplausibel'; end if;
  if exists (select 1 from scores where name = n and created_at > now() - interval '20 seconds') then
    raise exception 'zu schnell';
  end if;
  insert into scores (name, nights, wave, killed, leaked, finished)
  values (n, p_nights, p_wave, p_killed, p_leaked, p_nights >= 15);
end
$$;

revoke all on function public.submit_score(text, int, int, int, int) from public;
grant execute on function public.submit_score(text, int, int, int, int) to anon, authenticated;
