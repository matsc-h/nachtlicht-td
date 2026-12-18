-- Nachtlicht: Wochenzimmer statt tägliches Zimmer (ab v1.0.2)
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen (nach daily.sql).
-- Die Tabelle daily_scores bleibt. In der Spalte day steht jetzt das Datum des Montags der Woche (UTC).
-- submit_daily nimmt deshalb Montage der laufenden Woche an (bis 7 Tage zurück).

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
  if p_day < today - 7 or p_day > today + 1 then raise exception 'falscher Tag'; end if;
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
