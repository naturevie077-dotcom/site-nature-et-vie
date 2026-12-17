import AccountPage from '@/components/account/AccountPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Mon compte',
  description: 'Connectez-vous ou créez votre compte Nature et Vie pour retrouver vos informations et vos commandes. Le compte est facultatif pour acheter.',
  path: '/compte/',
  noindex: true,
});

export default function Compte() {
  return (
    <main className="section" style={{ paddingBlock: 'clamp(32px, 5vw, 72px)' }}>
      <div className="wrap">
        <header className="ac-head">
          <span className="eyebrow">Mon compte</span>
          <h1>Votre espace Nature et Vie</h1>
        </header>
        <AccountPage />
      </div>
    </main>
  );
}
