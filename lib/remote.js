// Accès public à la base (clé « anon » uniquement) :
//  - lecture des contenus publiés (pages, réglages, publicités actives, produits) ;
//  - envoi d'un message depuis le formulaire de contact (écriture seule, sans lecture possible).
// Si Supabase n'est pas configuré ou ne répond pas, le site garde son contenu d'origine.

const URL_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const remoteEnabled = Boolean(URL_BASE && ANON);

export async function rest(path) {
  const res = await fetch(`${URL_BASE}/rest/v1/${path}`, {
    headers: { apikey: ANON, Authorization: `Bearer ${ANON}` },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Lecture impossible (${res.status})`);
  return res.json();
}

// Ajoute une ligne dans une table ouverte à l'écriture publique (voir supabase/messages.sql).
export async function insertRow(table, row) {
  const res = await fetch(`${URL_BASE}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      apikey: ANON,
      Authorization: `Bearer ${ANON}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  });
  if (!res.ok) {
    const err = new Error(`Envoi impossible (${res.status})`);
    err.status = res.status;
    throw err;
  }
}
