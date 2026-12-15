-- Nachtlicht: Spielstand-Codes (Spielstand in einem anderen Browser laden)
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und ausführen.
-- Die Tabelle ist von außen nicht lesbar. Laden und Speichern gehen nur über die beiden Funktionen,
-- und nur mit dem Code (8 Zeichen aus 32, also rund 10^12 Möglichkeiten).

create table if not exists public.saves (
  code text primary key check (code ~ '^[2-9A-HJ-NP-Z]{8}$'),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.saves enable row level security;
-- absichtlich keine Policy und kein grant: direkt lesen oder schreiben geht nicht

create or replace function public.save_game(p_code text, p_data jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_code !~ '^[2-9A-HJ-NP-Z]{8}$' then raise exception 'falscher Code'; end if;
  if length(p_data::text) > 30000 then raise exception 'zu groß'; end if;
  insert into saves (code, data, updated_at) values (p_code, p_data, now())
  on conflict (code) do update set data = excluded.data, updated_at = now()
  where saves.updated_at < now() - interval '2 seconds';
end
$$;

create or replace function public.load_game(p_code text)
returns jsonb
language sql
security definer
set search_path = public
as $$
  select data from saves where code = upper(p_code);
$$;

revoke all on function public.save_game(text, jsonb) from public;
revoke all on function public.load_game(text) from public;
grant execute on function public.save_game(text, jsonb) to anon, authenticated;
grant execute on function public.load_game(text) to anon, authenticated;
