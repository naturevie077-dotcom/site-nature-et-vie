'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSite } from '../SiteProvider';
import { useShop } from '../shop/ShopProvider';
import { IcBack, IcBag, TabBag, TabChat, TabHeart, TabHome, TabUser } from './appIcons';

// Version téléphone et tablette : en-tête d'application et barre d'onglets en bas.
// Affichées seulement sur écran tactile ou étroit (voir .app-only dans app/app.css) ;
// l'ordinateur garde l'en-tête et le pied de page habituels.

const TABS = [
  { href: '/', label: 'Accueil', Icon: TabHome, match: (p) => p === '/' },
  { href: '/boutique/', label: 'Boutique', Icon: TabBag, match: (p) => p.startsWith('/boutique') },
  { href: '/favoris/', label: 'Favoris', Icon: TabHeart, match: (p) => p.startsWith('/favoris') },
  { href: '/compte/', label: 'Compte', Icon: TabUser, match: (p) => p.startsWith('/compte') },
  { href: '/contact/', label: 'Contact', Icon: TabChat, match: (p) => p.startsWith('/contact') },
];

// Pages qui dessinent elles-mêmes leur haut d'écran (grand titre ou photo produit).
const OWN_TOP = ['/boutique', '/contact', '/favoris', '/faq', '/livraison', '/compte', '/mentions-legales', '/cgv', '/confidentialite', '/cookies'];
const isProduct = (p) => p.startsWith('/boutique/produit');
const NO_TABS = ['/commande', '/admin'];
// Mon compte a son onglet : son écran n'a donc pas de bouton retour.

export function useGoBack() {
  const router = useRouter();
  return () => {
    if (typeof window !== 'undefined' && window.history.length > 1 && document.referrer.startsWith(window.location.origin)) router.back();
    else router.push('/');
  };
}

export function AppCart({ className = '' }) {
  const shop = useShop();
  const count = shop?.count || 0;
  return (
    <button type="button" className={`app-iconbtn ${className}`} onClick={() => shop?.setOpen(true)} aria-label={count ? `Panier, ${count} article${count > 1 ? 's' : ''}` : 'Panier'}>
      <IcBag size={22} />
      {count > 0 && <span className="app-badge">{count}</span>}
    </button>
  );
}

export function AppHeader() {
  const pathname = usePathname() || '/';
  const { site } = useSite();
  const goBack = useGoBack();
  if (isProduct(pathname) || OWN_TOP.some((p) => pathname.startsWith(p))) return null;
  const home = pathname === '/';

  return (
    <header className={`app-head${home ? ' app-head--home' : ''}`}>
      <div className="app-head-row">
        {home ? <span className="app-head-side" /> : (
          <button type="button" className="app-iconbtn app-head-side" onClick={goBack} aria-label="Retour"><IcBack /></button>
        )}
        <Link href="/" className="app-logo" aria-label="Nature et Vie — accueil"><img src="/assets/logo.png" alt="Nature et Vie" /></Link>
        <AppCart className="app-head-side" />
      </div>
      {home && site.announcement && <p className="app-announce">{site.announcement}</p>}
    </header>
  );
}

export function AppTabBar() {
  const pathname = usePathname() || '/';
  if (isProduct(pathname) || NO_TABS.some((p) => pathname.startsWith(p))) return null;
  return (
    <nav className="app-tabs" aria-label="Navigation">
      <div className="app-tabs-in">
        {TABS.map(({ href, label, Icon, match }) => {
          const on = match(pathname);
          return (
            <Link key={href} href={href} className={`app-tab${on ? ' is-on' : ''}`} aria-current={on ? 'page' : undefined}>
              <Icon size={26} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

// Grand titre d'écran (Boutique, Contact, Favoris), avec le panier à droite.
export function AppTitle({ title, sub, back, children }) {
  const goBack = useGoBack();
  return (
    <div className={`app-title${back ? ' app-title--back' : ''}`}>
      <div className="app-title-row">
        {back && <button type="button" className="app-iconbtn app-title-back" onClick={goBack} aria-label="Retour"><IcBack /></button>}
        <h1>{title}</h1>
        <AppCart />
      </div>
      {sub && <p className="app-title-sub">{sub}</p>}
      {children}
    </div>
  );
}
