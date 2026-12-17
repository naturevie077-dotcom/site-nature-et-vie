// Choix du visiteur sur les cookies, gardé dans son navigateur (clé « nv-consent »).
// Les cookies nécessaires (panier, connexion, fermeture des publicités) sont toujours actifs.
// Les autres catégories ne sont activées qu'avec l'accord du visiteur :
//   stats     = mesure d'audience (aucun outil n'est branché aujourd'hui)
//   services  = services externes optionnels (vidéos intégrées, cartes…)

const KEY = 'nv-consent';
const EVENT = 'nv-consent-change';
const OPEN = 'nv-cookie-open';

export function readConsent() {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) || 'null');
    if (v && typeof v === 'object') return { stats: v.stats === true, services: v.services === true, at: v.at || 0 };
  } catch {
    /* stockage indisponible */
  }
  return null;
}

export function saveConsent({ stats = false, services = false }) {
  const value = { stats, services, at: Date.now() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* le choix vaut pour la page affichée */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
  return value;
}

export const onConsentChange = (fn) => {
  const h = (e) => fn(e.detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
};

// Rouvre le panneau de réglage (lien « Gérer mes cookies » du pied de page).
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN));
export const onCookieSettingsOpen = (fn) => {
  window.addEventListener(OPEN, fn);
  return () => window.removeEventListener(OPEN, fn);
};
