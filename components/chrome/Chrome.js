'use client';

import { usePathname } from 'next/navigation';
import Footer from '../Footer';
import Header from '../Header';
import { AppHeader, AppTabBar } from '../app/AppChrome';
import ChatAgent from './ChatAgent';
import CookieBanner from './CookieBanner';
import FloatingContact from './FloatingContact';
import TopBar from './TopBar';

// Cadre commun de toutes les pages du site : bandeau, en-tête, pied de page, bulle de contact, bulle de discussion, cookies.
// Sur téléphone et tablette, l'en-tête et le pied de page laissent la place à l'en-tête d'application
// et à la barre d'onglets du bas (voir app/app.css : .desk-only / .app-only).
// L'administration (/admin) garde sa propre interface, sans ce cadre.
export default function Chrome({ children }) {
  const pathname = usePathname() || '';
  if (pathname.startsWith('/admin')) return children;
  return (
    <>
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <TopBar />
      <Header />
      <div className="app-only"><AppHeader /></div>
      <div id="contenu" className="app-page" key={pathname}>{children}</div>
      <Footer />
      <FloatingContact />
      <div className="app-only"><AppTabBar /></div>
      <ChatAgent />
      <CookieBanner />
    </>
  );
}
