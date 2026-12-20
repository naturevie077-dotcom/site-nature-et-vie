'use client';

import { usePathname } from 'next/navigation';
import Footer from '../Footer';
import Header from '../Header';
import ChatAgent from './ChatAgent';
import CookieBanner from './CookieBanner';
import FloatingContact from './FloatingContact';
import TopBar from './TopBar';

// Cadre commun de toutes les pages du site : bandeau, en-tête, pied de page, bulle de contact, bulle de discussion, cookies.
// L'administration (/admin) garde sa propre interface, sans ce cadre.
export default function Chrome({ children }) {
  const pathname = usePathname() || '';
  if (pathname.startsWith('/admin')) return children;
  return (
    <>
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <TopBar />
      <Header />
      <div id="contenu">{children}</div>
      <Footer />
      <FloatingContact />
      <ChatAgent />
      <CookieBanner />
    </>
  );
}
