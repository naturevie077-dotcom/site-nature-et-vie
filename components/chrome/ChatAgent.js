'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

// Bulle de discussion écrite (assistant ElevenLabs « Conseiller Nature et Vie ») :
// répond sur les produits, les prix, l'utilisation, la livraison et le paiement, puis mène à la fiche produit.
// Couleurs, icône et textes de la bulle se règlent dans ElevenLabs (agent ci-dessous).
// Ici, le site fixe seulement sa place : petite icône ronde juste au-dessus du bouton WhatsApp,
// avec le texte « Une question sur nos produits ? » qui apparaît au survol (ordinateur).
// Le script de la bulle est servi par le site lui-même (public/vendor), pas par un site tiers.
const AGENT_ID = 'agent_1401ma5cj5ygfbyr4skxeem92asa';
const SCRIPT_SRC = '/vendor/elevenlabs-convai-widget-0.34.0.js';
const HINT = 'Une question sur nos produits ?';

// Pas de bulle pendant la commande ni dans l'espace client.
const HIDDEN = ['/commande', '/compte'];

export default function ChatAgent() {
  const pathname = usePathname() || '';
  const hidden = HIDDEN.some((p) => pathname.startsWith(p));
  const ref = useRef(null);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    if (hidden || document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.type = 'module';
    s.async = true;
    document.body.appendChild(s);
  }, [hidden]);

  // Suit l'état de la bulle (fermée, carte ouverte, plein écran sur téléphone)
  // pour la remettre en place normale quand la discussion occupe tout l'écran,
  // et pour n'afficher le texte au survol que sur la petite icône fermée.
  useEffect(() => {
    const host = ref.current;
    if (!host) return undefined;
    let observer;
    let timer;

    const sync = () => {
      const root = host.shadowRoot;
      if (!root) return;
      const sheet = root.querySelector('.sheet');
      host.toggleAttribute('data-full', Boolean(root.querySelector('.sheet[data-variant="fullscreen"]')));
      host.toggleAttribute('data-open', Boolean(sheet));
      if (sheet) setHint(false);
    };

    const attach = () => {
      if (!host.shadowRoot) {
        timer = setTimeout(attach, 300);
        return;
      }
      sync();
      observer = new MutationObserver(sync);
      observer.observe(host.shadowRoot, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-variant', 'class'] });
    };
    attach();

    // Le survol de l'icône fermée (bouton rond de la bulle) affiche le texte.
    const onLauncher = (e) => e.composedPath().some((n) => n instanceof Element && n.matches?.('button.rounded-full.w-12'));
    const over = (e) => { if (!host.hasAttribute('data-open') && onLauncher(e)) setHint(true); };
    const out = (e) => { if (!onLauncher(e) || !e.relatedTarget) setHint(false); };
    const focusIn = (e) => { if (!host.hasAttribute('data-open') && onLauncher(e)) setHint(true); };
    const focusOut = () => setHint(false);
    host.addEventListener('mouseover', over);
    host.addEventListener('mouseout', out);
    host.addEventListener('focusin', focusIn);
    host.addEventListener('focusout', focusOut);

    return () => {
      clearTimeout(timer);
      observer?.disconnect();
      host.removeEventListener('mouseover', over);
      host.removeEventListener('mouseout', out);
      host.removeEventListener('focusin', focusIn);
      host.removeEventListener('focusout', focusOut);
    };
  }, [hidden]);

  if (hidden) return null;
  return (
    <>
      <elevenlabs-convai ref={ref} className="nv-chat" agent-id={AGENT_ID} placement="bottom-right" start-collapsed="always" />
      <span className={`nv-chat-hint${hint ? ' is-shown' : ''}`} aria-hidden="true">{HINT}</span>
    </>
  );
}
