-- Nachtlicht: Schwierigkeitsstufe in der Bestenliste
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen (nach schema.sql).
-- lvl: 0 = Einfach, 1 = Normal, 2 = Hart, 3 = Nightmare. Alte Einträge zählen als Normal.

alter table public.scores add column if not exists lvl smallint not null default 1 check (lvl between 0 and 3);
create index if not exists scores_rank_lvl on public.scores (lvl desc, nights desc, wave desc, leaked asc);

create or replace function public.submit_score(p_name text, p_nights int, p_wave int, p_killed int, p_leaked int, p_lvl int)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  n text := left(trim(regexp_replace(p_name, '[[:cntrl:]]', '', 'g')), 20);
begin
  if n = '' then raise exception 'Name fehlt'; end if;
  if p_lvl < 0 or p_lvl > 3 then raise exception 'unplausibel'; end if;
  if p_killed > (p_nights + 1) * 1800 then raise exception 'unplausibel'; end if;
  if exists (select 1 from scores where name = n and created_at > now() - interval '20 seconds') then
    raise exception 'zu schnell';
  end if;
  insert into scores (name, nights, wave, killed, leaked, finished, lvl)
  values (n, p_nights, p_wave, p_killed, p_leaked, p_nights >= 15, p_lvl);
end
$$;

revoke all on function public.submit_score(text, int, int, int, int, int) from public;
grant execute on function public.submit_score(text, int, int, int, int, int) to anon, authenticated;
