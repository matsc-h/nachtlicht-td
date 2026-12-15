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

export async function topScores(limit = 20) {
  const q = `select=name,nights,wave,leaked,finished,created_at&order=nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${limit}`;
  const r = await fetch(`${CONFIG.url}/rest/v1/scores?${q}`, { headers: headers() });
  if (!r.ok) throw new Error(tr('lbUnreachable'));
  return r.json();
}

export async function submitScore({ name, nights, wave, killed, leaked }) {
  const r = await fetch(`${CONFIG.url}/rest/v1/rpc/submit_score`, {
    method: 'POST', headers: headers(),
    body: JSON.stringify({ p_name: name, p_nights: nights, p_wave: wave, p_killed: killed, p_leaked: leaked }),
  });
  if (!r.ok) {
    const t = await r.text();
    throw new Error(/zu schnell/.test(t) ? tr('lbWait') : tr('lbFailed'));
  }
}
