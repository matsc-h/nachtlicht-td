import { t as tr } from './i18n.js';
// Bestenliste über Supabase (siehe supabase/schema.sql). Ohne Einträge in CONFIG bleibt alles ausgeblendet.
// Der öffentliche Schlüssel (anon/publishable) darf hier stehen: Lesen ist erlaubt, Schreiben nur über submit_score().
export const CONFIG = {
  url: 'https://smkrjeclpgmbknithiqe.supabase.co',
  key: 'sb_publishable_c3MfGT9aDZdh7pR1AGMDzA_UDhLXyqA',
};

export const enabled = () => !!(CONFIG.url && CONFIG.key);

function headers() {
  const h = { apikey: CONFIG.key, 'Content-Type': 'application/json' };
  if (CONFIG.key.startsWith('eyJ')) h.Authorization = 'Bearer ' + CONFIG.key;
  return h;
}

// Mit Schwierigkeitsstufe (lvl, siehe supabase/difficulty.sql) zuerst nach Stufe sortiert.
// Ist die Spalte noch nicht angelegt, geht es ohne weiter.
// only: nur eine Stufe (0–3), sonst alle. Mit Live-Spalten (supabase/live.sql) kommen run_id, live und updated_at dazu.
export async function topScores(limit = 20, only = null) {
  const filt = only != null ? `&lvl=eq.${only | 0}` : '';
  // Einträge aus dem Wochenzimmer (Spalte week, supabase/week_runs.sql) gehören nicht in die normale Liste
  const q = (lvl, live, wk) => `select=name,nights,wave,leaked,finished,created_at${lvl ? ',lvl' : ''}${live ? ',run_id,live,updated_at' : ''}&order=${lvl ? 'lvl.desc,' : ''}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${limit}${lvl ? filt : ''}${wk ? '&week=is.null' : ''}`;
  let r = await fetch(`${CONFIG.url}/rest/v1/scores?${q(true, true, true)}`, { headers: headers() });
  if (!r.ok) r = await fetch(`${CONFIG.url}/rest/v1/scores?${q(true, true)}`, { headers: headers() });
  if (!r.ok) r = await fetch(`${CONFIG.url}/rest/v1/scores?${q(true, false)}`, { headers: headers() });
  if (!r.ok) r = await fetch(`${CONFIG.url}/rest/v1/scores?${q(false, false)}`, { headers: headers() });
  if (!r.ok) throw new Error(tr('lbUnreachable'));
  return r.json();
}

export async function submitScore({ name, nights, wave, killed, leaked, lvl = 1 }) {
  const body = { p_name: name, p_nights: nights, p_wave: wave, p_killed: killed, p_leaked: leaked };
  const send = (b) => fetch(`${CONFIG.url}/rest/v1/rpc/submit_score`, { method: 'POST', headers: headers(), body: JSON.stringify(b) });
  let r = await send({ ...body, p_lvl: lvl });
  // alte Datenbank ohne Stufe: Funktion mit 6 Parametern gibt es nicht (404), dann ohne Stufe
  if (r.status === 404) r = await send(body);
  if (!r.ok) {
    const t = await r.text();
    throw new Error(/zu schnell/.test(t) ? tr('lbWait') : tr('lbFailed'));
  }
}

// Live-Eintrag des laufenden Runs (supabase/live.sql). Gibt false zurück, wenn die Datenbank das noch nicht kann.
// Mit week (Montag der Woche) geht der Eintrag in die Liste des Wochenzimmers (live_week, supabase/week_runs.sql).
let liveMissing = false, weekMissing = false;
export const liveReady = () => !liveMissing;
export async function liveScore({ run, token, name, nights, wave, killed, leaked, lvl = 1, live = true, week = null }) {
  if (week ? weekMissing : liveMissing) return false;
  const body = { p_run: run, p_token: token, p_name: name, p_nights: nights, p_wave: wave, p_killed: killed, p_leaked: leaked, p_live: live };
  const r = await fetch(`${CONFIG.url}/rest/v1/rpc/${week ? 'live_week' : 'live_score'}`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify(week ? { ...body, p_week: week } : { ...body, p_lvl: lvl }),
  });
  if (r.status === 404) { if (week) weekMissing = true; else liveMissing = true; return false; }
  if (!r.ok) {
    const t = await r.text();
    throw new Error(/zu schnell/.test(t) ? tr('lbWait') : tr('lbFailed'));
  }
  return true;
}
// Eigener Eintrag (falls er nicht unter den ersten steht)
export async function ownScore(run) {
  const r = await fetch(`${CONFIG.url}/rest/v1/scores?select=name,nights,wave,leaked,finished,lvl,run_id,live,updated_at&run_id=eq.${encodeURIComponent(run)}`, { headers: headers() });
  if (!r.ok) return null;
  const a = await r.json();
  return a[0] || null;
}

// Wochenzimmer: Durchläufe mit Spalte week = Montag der Woche (supabase/week_runs.sql)
export async function topWeek(day, limit = 100) {
  const q = `select=name,nights,wave,leaked,finished,run_id,live,updated_at&week=eq.${encodeURIComponent(day)}&order=nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${limit}`;
  const r = await fetch(`${CONFIG.url}/rest/v1/scores?${q}`, { headers: headers() });
  if (!r.ok) throw new Error(tr('lbUnreachable'));
  return r.json();
}

// Spielstand-Codes (siehe supabase/saves.sql)
const CODE_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export function newCode() {
  const a = new Uint32Array(8); crypto.getRandomValues(a);
  return Array.from(a, (x) => CODE_CHARS[x % 32]).join('');
}
export const cleanCode = (c) => String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 8);
export const showCode = (c) => c.slice(0, 4) + '-' + c.slice(4);
export async function cloudSave(code, data) {
  const r = await fetch(`${CONFIG.url}/rest/v1/rpc/save_game`, { method: 'POST', headers: headers(), body: JSON.stringify({ p_code: code, p_data: data }) });
  if (!r.ok) throw new Error(tr('lbFailed'));
}
export async function cloudLoad(code) {
  const r = await fetch(`${CONFIG.url}/rest/v1/rpc/load_game`, { method: 'POST', headers: headers(), body: JSON.stringify({ p_code: code }) });
  if (!r.ok) throw new Error(tr('lbUnreachable'));
  return r.json();
}
