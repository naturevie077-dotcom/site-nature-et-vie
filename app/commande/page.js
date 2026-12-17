import Checkout from '@/components/shop/Checkout';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Ma commande',
  description: 'Finalisez votre commande Nature et Vie : coordonnées de livraison, puis envoi à un conseiller sur WhatsApp.',
  path: '/commande/',
  noindex: true,
});

export default function Commande() {
  return (
    <main className="section" style={{ paddingBlock: 'clamp(32px, 5vw, 72px)' }}>
      <div className="wrap">
        <Checkout />
      </div>
    </main>
  );
}
