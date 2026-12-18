// Avant chaque construction du site : copie des contenus publiés dans la base (réglages, pages, produits)
// dans lib/snapshot.json. Les pages exportées s'affichent ainsi tout de suite avec le contenu en ligne,
// sans montrer d'abord le contenu d'origine du code. Le site relit ensuite la base dans le navigateur
// pour prendre en compte les changements faits depuis la construction.
// Si la base ne répond pas, la copie précédente est gardée (ou, à défaut, un fichier vide :
// le site garde alors son contenu d'origine au premier affichage).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function loadEnv(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
loadEnv('.env.local');
loadEnv('.env');

const URL_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const OUT = new URL('../lib/snapshot.json', import.meta.url);

async function rest(path) {
  const res = await fetch(`${URL_BASE}/rest/v1/${path}`, { headers: { apikey: ANON, Authorization: `Bearer ${ANON}` } });
  if (!res.ok) throw new Error(`${path} : ${res.status}`);
  return res.json();
}

let snapshot = null;
if (URL_BASE && ANON) {
  try {
    const [settings, pages, products] = await Promise.all([
      rest('settings?select=key,value'),
      rest('pages?select=slug,blocks'),
      rest('products?select=*&order=position.asc&limit=200'),
    ]);
    snapshot = {
      takenAt: new Date().toISOString(),
      settings: Object.fromEntries(settings.map((r) => [r.key, r.value])),
      pages: Object.fromEntries(pages.map((r) => [r.slug, r.blocks])),
      products,
    };
    console.log(`Contenus copiés : ${settings.length} réglages, ${pages.length} pages, ${products.length} produits.`);
  } catch (e) {
    console.warn(`Copie des contenus impossible (${e.message}).`);
  }
}
if (snapshot) writeFileSync(OUT, `${JSON.stringify(snapshot)}\n`);
else if (existsSync(fileURLToPath(OUT))) console.warn('La copie précédente (lib/snapshot.json) est gardée.');
else { writeFileSync(OUT, '{}\n'); console.warn('Aucune copie : le site gardera son contenu d’origine au premier affichage.'); }
