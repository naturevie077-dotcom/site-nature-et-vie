import Link from 'next/link';
import { Suspense } from 'react';
import { NotifyForm } from '@/components/Forms';
import ShopGrid from '@/components/shop/ShopGrid';
import AppShop from '@/components/app/AppShop';
import { stagger } from '@/lib/stagger';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Boutique',
  description:
    'La boutique Nature et Vie : compléments alimentaires, tisanes, cafés nutritifs et solutions naturelles. Composition et prix affichés, commande confirmée avec un conseiller.',
  path: '/boutique/',
});

const etapes = [
  ['01', 'Choisir', 'Parcourez la boutique et ajoutez vos produits au panier.'],
  ['02', 'Commander', 'Indiquez où vous livrer : votre commande est transmise à un conseiller.'],
  ['03', 'Recevoir', 'Le conseiller confirme la disponibilité, le règlement et la livraison, puis vous êtes livré.'],
];

const reglements = ['Wave', 'Orange Money', 'MTN Mobile Money', 'Moov Money'];

export default function Boutique() {
  return (
    <>
    <AppShop />
    <main className="desk-only">
      <section className="shop-head">
        <div className="wrap">
          <nav className="shop-crumbs" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">Boutique</span>
          </nav>
          <h1 className="nv-in nv-i1">La boutique</h1>
          <p className="nv-in nv-i2">Composition, origine et prix affichés pour chaque produit. Votre commande est confirmée avec un conseiller.</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(64px, 8vw, 110px)' }}>
        <div className="wrap">
          <Suspense fallback={<p className="p" style={{ textAlign: 'center' }}>Chargement de la boutique…</p>}>
            <ShopGrid />
          </Suspense>
        </div>
      </section>

      <section className="section section--cream" style={{ padding: 'clamp(64px, 8vw, 104px) var(--gutter)' }}>
        <div className="wrap stack" style={{ gap: 48 }}>
          <div className="section-title">
            <span className="eyebrow nv-r">Commander</span>
            <h2 className="h2 nv-r">Trois étapes, un conseiller à vos côtés.</h2>
          </div>
          <div className="cols cols--steps">
            {etapes.map(([num, titre, texte], i) => (
              <div className={`stack nv-r${stagger(i)}`} style={{ gap: 14 }} key={num}>
                <span className="numeral" style={{ fontSize: 60 }}>{num}</span>
                <h3 className="h3">{titre}</h3>
                <p className="p p--sm">{texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ padding: 'clamp(64px, 8vw, 104px) var(--gutter)' }}>
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div className="stack" style={{ gap: 20 }}>
            <span className="eyebrow nv-r">Règlement</span>
            <h2 className="h2 nv-r" style={{ fontSize: 'clamp(32px, 3.8vw, 48px)' }}>Convenu avec votre conseiller.</h2>
            <ul className="chips nv-r">
              {reglements.map((p) => (<li key={p}>{p}</li>))}
            </ul>
            <p className="p p--sm nv-r">Le paiement par carte bancaire en ligne ouvrira prochainement.</p>
          </div>
          <div className="stack" style={{ gap: 20 }}>
            <span className="eyebrow nv-r">Livraison</span>
            <h2 className="h2 nv-r" style={{ fontSize: 'clamp(32px, 3.8vw, 48px)' }}>Chez vous, avec soin.</h2>
            <p className="p p--sm nv-r" style={{ lineHeight: 1.85 }}>Livraison à domicile à Abidjan, expédition dans toute la Côte d'Ivoire et au-delà des frontières : Gabon, Congo, Togo, Mali, Mayotte et France. Les délais et les frais de livraison vous sont confirmés par votre conseiller.</p>
            <Link href="/livraison/" className="link-gold nv-r">Tout savoir sur la livraison</Link>
          </div>
        </div>
      </section>

      <section className="section section--dark on-dark" style={{ padding: 'clamp(64px, 8vw, 100px) var(--gutter)' }}>
        <div className="stack center" style={{ maxWidth: 860, margin: '0 auto', gap: 22 }}>
          <h2 className="h2 nv-r" style={{ fontSize: 'clamp(30px, 3.4vw, 44px)', lineHeight: 1.15 }}>Être prévenu de l'ouverture du paiement en ligne</h2>
          <p className="p p--sm nv-r" style={{ maxWidth: 560, lineHeight: 1.85 }}>
            Laissez votre numéro WhatsApp : nous vous écrirons dès que vous pourrez payer directement sur le site.
          </p>
          <NotifyForm />
        </div>
      </section>
    </main>
    </>
  );
}
