import Link from 'next/link';
import RedirectTo from '@/components/RedirectTo';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Nos gammes',
  description: 'Les gammes Nature et Vie se trouvent dans la boutique.',
  path: '/nos-gammes/',
  noindex: true,
});

// Ancienne page : les gammes sont désormais dans la boutique.
export default function NosGammes() {
  return (
    <main className="section" style={{ textAlign: 'center' }}>
      <RedirectTo to="/boutique/" />
      <p className="p">Les gammes se trouvent désormais dans la boutique.</p>
      <Link href="/boutique/" className="btn btn--dark" style={{ marginTop: 20 }}>Aller à la boutique</Link>
    </main>
  );
}
