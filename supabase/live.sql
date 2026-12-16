-- Nachtlicht: Live-Bestenliste (laufende Runs werden nach jeder Welle aktualisiert)
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen (nach schema.sql und difficulty.sql).
-- Jeder Run bekommt eine zufällige run_id und ein geheimes token. Nur wer das token kennt, kann seinen Eintrag ändern.
-- Das token ist für niemanden lesbar (Spaltenrechte unten).

alter table public.scores add column if not exists run_id uuid;
alter table public.scores add column if not exists token text;
alter table public.scores add column if not exists live boolean not null default false;
alter table public.scores add column if not exists updated_at timestamptz not null default now();
create unique index if not exists scores_run on public.scores (run_id) where run_id is not null;

-- Lesen nur ohne token
revoke select on public.scores from anon, authenticated;
grant select (id, name, nights, wave, killed, leaked, finished, created_at, lvl, run_id, live, updated_at) on public.scores to anon, authenticated;

create or replace function public.live_score(p_run uuid, p_token text, p_name text, p_nights int, p_wave int, p_killed int, p_leaked int, p_lvl int, p_live boolean)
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
  if p_lvl < 0 or p_lvl > 3 or p_nights < 0 or p_nights > 500 or p_wave < 0 or p_wave > 10 then raise exception 'unplausibel'; end if;
  if p_killed > (p_nights + 1) * 1800 then raise exception 'unplausibel'; end if;
  select * into r from scores where run_id = p_run;
  if found then
    if r.token is distinct from p_token then raise exception 'fremder Run'; end if;
    -- höchstens alle 3 s, außer beim Abschluss
    if p_live and r.updated_at > now() - interval '3 seconds' then return; end if;
    update scores set name = n, nights = p_nights, wave = p_wave, killed = p_killed, leaked = p_leaked,
      finished = p_nights >= 15, lvl = p_lvl, live = p_live, updated_at = now()
    where run_id = p_run;
  else
    if exists (select 1 from scores where name = n and created_at > now() - interval '20 seconds') then
      raise exception 'zu schnell';
    end if;
    insert into scores (name, nights, wave, killed, leaked, finished, lvl, run_id, token, live)
    values (n, p_nights, p_wave, p_killed, p_leaked, p_nights >= 15, p_lvl, p_run, p_token, p_live);
  end if;
end
$$;

revoke all on function public.live_score(uuid, text, text, int, int, int, int, int, boolean) from public;
grant execute on function public.live_score(uuid, text, text, int, int, int, int, int, boolean) to anon, authenticated;
