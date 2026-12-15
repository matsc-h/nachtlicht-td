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
export async function topScores(limit = 20) {
  const q = (lvl) => `select=name,nights,wave,leaked,finished,created_at${lvl ? ',lvl' : ''}&order=${lvl ? 'lvl.desc,' : ''}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${limit}`;
  let r = await fetch(`${CONFIG.url}/rest/v1/scores?${q(true)}`, { headers: headers() });
  if (!r.ok) r = await fetch(`${CONFIG.url}/rest/v1/scores?${q(false)}`, { headers: headers() });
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

// Tägliches Zimmer (siehe supabase/daily.sql)
export async function topDaily(day, limit = 20) {
  const q = `select=name,won,wave,ruhe,killed&day=eq.${encodeURIComponent(day)}&order=won.desc,wave.desc,ruhe.desc,killed.desc,created_at.asc&limit=${limit}`;
  const r = await fetch(`${CONFIG.url}/rest/v1/daily_scores?${q}`, { headers: headers() });
  if (!r.ok) throw new Error(tr('lbUnreachable'));
  return r.json();
}

export async function submitDaily({ day, name, won, wave, ruhe, killed }) {
  const r = await fetch(`${CONFIG.url}/rest/v1/rpc/submit_daily`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({ p_day: day, p_name: name, p_won: won, p_wave: wave, p_ruhe: ruhe, p_killed: killed }),
  });
  if (!r.ok) {
    const t = await r.text();
    throw new Error(/zu schnell/.test(t) ? tr('lbWait') : tr('lbFailed'));
  }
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
