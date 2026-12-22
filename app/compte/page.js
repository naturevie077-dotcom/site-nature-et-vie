import AccountPage from '@/components/account/AccountPage';
import { AppTitle } from '@/components/app/AppChrome';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Mon compte',
  description: 'Connectez-vous ou créez votre compte Nature et Vie pour retrouver vos informations et vos commandes. Le compte est facultatif pour acheter.',
  path: '/compte/',
  noindex: true,
});

export default function Compte() {
  return (
    <main className="ac-page">
      {/* Téléphone et tablette : grand titre d'application ; le formulaire du compte reste le même */}
      <div className="app-only"><AppTitle back title="Mon compte" sub="Retrouvez vos informations et vos commandes." /></div>
      <section className="section ac-section" style={{ paddingBlock: 'clamp(32px, 5vw, 72px)' }}>
      <div className="wrap">
        <header className="ac-head desk-only">
          <span className="eyebrow">Mon compte</span>
          <h1>Votre espace Nature et Vie</h1>
        </header>
        <AccountPage />
      </div>
      </section>
    </main>
  );
}
