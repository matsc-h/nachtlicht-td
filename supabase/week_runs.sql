-- Nachtlicht: Wochenzimmer als ganzer Durchlauf (Nacht 1 bis 15, für alle gleich)
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen (nach live.sql).
-- Läufe im Wochenzimmer stehen in derselben Tabelle scores, mit week = Montag der Woche.
-- Die normale Bestenliste zeigt nur Einträge ohne week.

alter table public.scores add column if not exists week date;
create index if not exists scores_week on public.scores (week) where week is not null;
grant select (week) on public.scores to anon, authenticated;

create or replace function public.live_week(p_run uuid, p_token text, p_name text, p_nights int, p_wave int, p_killed int, p_leaked int, p_live boolean, p_week date)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  n text := left(trim(regexp_replace(p_name, '[[:cntrl:]]', '', 'g')), 20);
  r scores%rowtype;
begin
  if n = '' then raise exception 'Name fehlt'; end if;
  if p_token is null or char_length(p_token) < 16 then raise exception 'unplausibel'; end if;
  -- Montag dieser oder der letzten zwei Wochen (ein angefangener Lauf darf über den Wochenwechsel zu Ende gehen)
  if p_week is null or extract(isodow from p_week) <> 1 or p_week < current_date - 14 or p_week > current_date + 1 then raise exception 'unplausibel'; end if;
  if p_nights < 0 or p_nights > 15 or p_wave < 0 or p_wave > 10 then raise exception 'unplausibel'; end if;
  if p_killed > (p_nights + 1) * 1800 then raise exception 'unplausibel'; end if;
  select * into r from scores where run_id = p_run;
  if found then
    if r.token is distinct from p_token or r.week is distinct from p_week then raise exception 'fremder Run'; end if;
    if p_live and r.updated_at > now() - interval '3 seconds' then return; end if;
    update scores set name = n, nights = p_nights, wave = p_wave, killed = p_killed, leaked = p_leaked,
      finished = p_nights >= 15, live = p_live, updated_at = now()
    where run_id = p_run;
  else
    if exists (select 1 from scores where name = n and created_at > now() - interval '20 seconds') then
      raise exception 'zu schnell';
    end if;
    insert into scores (name, nights, wave, killed, leaked, finished, lvl, run_id, token, live, week)
    values (n, p_nights, p_wave, p_killed, p_leaked, p_nights >= 15, 1, p_run, p_token, p_live, p_week);
  end if;
end
$$;

revoke all on function public.live_week(uuid, text, text, int, int, int, int, boolean, date) from public;
grant execute on function public.live_week(uuid, text, text, int, int, int, int, boolean, date) to anon, authenticated;
