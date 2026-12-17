import Link from 'next/link';

export const metadata = { title: 'Page introuvable' };

export default function NotFound() {
  return (
    <main className="notfound">
      <span className="eyebrow eyebrow--light">Erreur 404</span>
      <h1>Cette page est introuvable.</h1>
      <p style={{ margin: 0, maxWidth: 460, fontWeight: 300, lineHeight: 1.7 }}>Elle a peut-être changé d’adresse. Retrouvez nos produits dans la boutique.</p>
      <Link className="btn" href="/boutique/">Aller à la boutique</Link>
    </main>
  );
}
