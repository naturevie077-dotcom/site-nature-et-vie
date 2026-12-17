'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { formatPrice, productUrl } from '@/lib/catalog';
import { GAMMES, helpLinks, maisonLinks, whatsappLink } from '@/lib/site';
import { IconChevronDown, IconClose, IconMenu, IconUser, IconWhatsapp } from './icons';
import { useSite } from './SiteProvider';
import SearchBox from './chrome/SearchBox';
import CartButton from './shop/CartButton';
import { useShop } from './shop/ShopProvider';

const gammeHref = (g) => `/boutique/?gamme=${g.slug}`;

// Menu déroulant simple (ordinateur : au survol ; clavier et téléphone : au clic).
function Drop({ label, items, current, id, openId, setOpenId }) {
  const open = openId === id;
  const timer = useRef(null);
  const hoverable = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const enter = () => { if (!hoverable()) return; clearTimeout(timer.current); setOpenId(id); };
  const leave = () => { if (!hoverable()) return; timer.current = setTimeout(() => setOpenId((c) => (c === id ? null : c)), 140); };

  return (
    <div className={`sh-item${current ? ' is-current' : ''}`} onMouseEnter={enter} onMouseLeave={leave}>
      <button type="button" className="sh-link" aria-expanded={open} onClick={() => setOpenId(open ? null : id)}>
        {label} <IconChevronDown size={14} />
      </button>
      {open && (
        <div className="sh-drop" onMouseEnter={enter} onMouseLeave={leave}>
          {items.map((it) => (<Link key={it.href} href={it.href} onClick={() => setOpenId(null)}>{it.label}</Link>))}
        </div>
      )}
    </div>
  );
}

// Boutique : un grand panneau avec les gammes et quelques produits.
function ShopMenu({ openId, setOpenId, current }) {
  const shop = useShop();
  const { site } = useSite();
  const open = openId === 'shop';
  const timer = useRef(null);
  const hoverable = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const enter = () => { if (!hoverable()) return; clearTimeout(timer.current); setOpenId('shop'); };
  const leave = () => { if (!hoverable()) return; timer.current = setTimeout(() => setOpenId((c) => (c === 'shop' ? null : c)), 140); };
  const picks = (shop?.products || []).filter((p) => p.status === 'available').slice(0, 3);
  const wa = whatsappLink(site, 'Bonjour Nature et Vie, j’aimerais être conseillé(e) pour choisir.');

  return (
    <div className={`sh-item sh-item--mega${current ? ' is-current' : ''}`} onMouseEnter={enter} onMouseLeave={leave}>
      <Link href="/boutique/" className="sh-link" onClick={() => setOpenId(null)}>Boutique</Link>
      <button type="button" className="sh-caret" aria-expanded={open} aria-label="Ouvrir le menu de la boutique" onClick={() => setOpenId(open ? null : 'shop')}>
        <IconChevronDown size={14} />
      </button>
      {open && (
        <div className="sh-mega" onMouseEnter={enter} onMouseLeave={leave}>
          <div className="sh-mega-in">
            <div className="sh-mega-col">
              <p className="sh-mega-title">Nos gammes</p>
              {GAMMES.map((g) => (
                <Link key={g.slug} href={gammeHref(g)} className="sh-mega-gamme" onClick={() => setOpenId(null)}>
                  <strong>{g.label}</strong><span>{g.text}</span>
                </Link>
              ))}
              <Link href="/boutique/" className="sh-mega-all" onClick={() => setOpenId(null)}>Voir toute la boutique</Link>
            </div>
            {picks.length > 0 && (
              <div className="sh-mega-col sh-mega-col--picks">
                <p className="sh-mega-title">À découvrir</p>
                {picks.map((p) => (
                  <Link key={p.id} href={productUrl(p)} className="sh-mega-pick" onClick={() => setOpenId(null)}>
                    {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span className="sh-mega-ph" />}
                    <span><strong>{p.name}</strong>{p.price != null && <small>{formatPrice(p.price)} FCFA</small>}</span>
                  </Link>
                ))}
              </div>
            )}
            <div className="sh-mega-col sh-mega-col--help">
              <p className="sh-mega-title">Un conseil ?</p>
              <p className="sh-mega-text">Un conseiller vous aide à choisir, sur WhatsApp ou par téléphone.</p>
              <a className="btn btn--solid btn--sm" href={wa} {...(wa.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <IconWhatsapp size={16} /> Parler à un conseiller
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="sh-acc">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>{title} <IconChevronDown size={16} /></button>
      {open && <div className="sh-acc-body">{children}</div>}
    </div>
  );
}

// En-tête de la boutique : logo, recherche, compte, panier, puis le menu.
export default function Header() {
  const pathname = usePathname() || '/';
  const [openId, setOpenId] = useState(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => { setOpenId(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpenId(null); setMobile(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobile]);

  const inGroup = (items) => items.some((i) => pathname.startsWith(i.href));

  return (
    <header className="sh">
      <div className="sh-row">
        <button type="button" className="sh-burger" aria-expanded={mobile} aria-controls="sh-mobile" onClick={() => setMobile((v) => !v)} aria-label={mobile ? 'Fermer le menu' : 'Ouvrir le menu'}>
          {mobile ? <IconClose size={24} /> : <IconMenu size={24} />}
        </button>
        <Link href="/" className="sh-logo" aria-label="Nature et Vie — accueil">
          <img src="/assets/logo.png" alt="Nature et Vie" />
        </Link>
        <SearchBox className="sh-search" />
        <div className="sh-tools">
          <Link href="/compte/" className="sh-tool" aria-label="Mon compte" title="Mon compte"><IconUser size={22} /><span>Mon compte</span></Link>
          <CartButton />
        </div>
      </div>

      <nav className="sh-nav" aria-label="Navigation principale">
        <div className="sh-nav-in">
          <ShopMenu openId={openId} setOpenId={setOpenId} current={pathname.startsWith('/boutique')} />
          <Drop id="marque" label="La marque" items={maisonLinks} current={inGroup(maisonLinks)} openId={openId} setOpenId={setOpenId} />
          <Drop id="aide" label="Aide" items={helpLinks.slice(0, 3)} current={inGroup(helpLinks.slice(0, 2))} openId={openId} setOpenId={setOpenId} />
          <div className="sh-item"><Link href="/contact/" className="sh-link" aria-current={pathname.startsWith('/contact') ? 'page' : undefined}>Contact</Link></div>
        </div>
      </nav>

      {mobile && (
        <div className="sh-mobile" id="sh-mobile">
          <SearchBox className="sh-search-m" onNavigate={() => setMobile(false)} />
          <nav aria-label="Menu mobile">
            <Link href="/" className="sh-m-link">Accueil</Link>
            <Accordion title="Boutique">
              <Link href="/boutique/">Toute la boutique</Link>
              {GAMMES.map((g) => (<Link key={g.slug} href={gammeHref(g)}>{g.label}</Link>))}
            </Accordion>
            <Accordion title="La marque">
              {maisonLinks.map((i) => (<Link key={i.href} href={i.href}>{i.label}</Link>))}
            </Accordion>
            <Accordion title="Aide">
              {helpLinks.map((i) => (<Link key={i.href} href={i.href}>{i.label}</Link>))}
            </Accordion>
            <Link href="/contact/" className="sh-m-link">Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
