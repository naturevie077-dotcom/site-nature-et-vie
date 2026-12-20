'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Bulle de discussion écrite (assistant ElevenLabs « Conseiller Nature et Vie ») :
// répond sur les produits, les prix, l'utilisation, la livraison et le paiement, puis mène à la fiche produit.
// Place, couleurs et textes de la bulle se règlent dans ElevenLabs (agent ci-dessous).
// Le script de la bulle est servi par le site lui-même (public/vendor), pas par un site tiers.
const AGENT_ID = 'agent_1401ma5cj5ygfbyr4skxeem92asa';
const SCRIPT_SRC = '/vendor/elevenlabs-convai-widget-0.34.0.js';

// Pas de bulle pendant la commande ni dans l'espace client.
const HIDDEN = ['/commande', '/compte'];

export default function ChatAgent() {
  const pathname = usePathname() || '';
  const hidden = HIDDEN.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (hidden || document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.type = 'module';
    s.async = true;
    document.body.appendChild(s);
  }, [hidden]);

  if (hidden) return null;
  return <elevenlabs-convai agent-id={AGENT_ID} />;
}
