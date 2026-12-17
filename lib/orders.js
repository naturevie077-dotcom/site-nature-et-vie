// Commandes de la boutique.
//
// Une commande est enregistrée dans la base (table `orders`, voir supabase/accounts.sql) puis
// le client l'envoie sur WhatsApp à un conseiller, qui confirme disponibilité, règlement et livraison.
// L'enregistrement est « au mieux » : si la base est injoignable, la commande WhatsApp reste possible.

import { formatPrice } from './catalog';
import { getCustomerSupabase, supabaseConfigured } from './supabase';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Numéro de commande lisible, ex. NV-261111-K7QF
export function newOrderRef() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  return `NV-${ymd}-${Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('')}`;
}

export const clip = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

// Enregistre la commande. Renvoie { saved: true } ou { saved: false } sans jamais bloquer le client.
export async function saveOrder({ ref, customer, items, total }) {
  if (!supabaseConfigured) return { saved: false };
  try {
    const sb = await getCustomerSupabase();
    const { data } = await sb.auth.getSession();
    const row = {
      ref,
      user_id: data?.session?.user?.id ?? null,
      name: clip(customer.name, 120),
      phone: clip(customer.phone, 40),
      email: clip(customer.email, 200),
      city: clip(customer.city, 80),
      address: clip(customer.address, 300),
      note: clip(customer.note, 1000),
      items: items.map(({ product, qty }) => ({ id: product.id, name: product.name, qty, unit_price: product.price })),
      total,
      status: 'new',
      channel: 'whatsapp',
    };
    const { error } = await sb.from('orders').insert(row);
    return { saved: !error, error: error?.message };
  } catch (e) {
    return { saved: false, error: e?.message };
  }
}

// Message WhatsApp de la commande.
export function orderWhatsappMessage({ ref, customer, items, total }) {
  const rows = items.map(({ product, qty }) => `- ${qty} × ${product.name} (${formatPrice(product.price)} FCFA)`);
  return [
    `Bonjour Nature et Vie, je confirme ma commande ${ref} :`,
    ...rows,
    `Total : ${formatPrice(total)} FCFA`,
    '',
    `Nom : ${customer.name}`,
    `Téléphone : ${customer.phone}`,
    `Ville : ${customer.city}`,
    `Adresse de livraison : ${customer.address}`,
    customer.note ? `Précisions : ${customer.note}` : '',
    '',
    'Pouvez-vous me confirmer la disponibilité, le règlement et la livraison ?',
  ]
    .filter((l, i, a) => l !== '' || (a[i - 1] !== '' && i > 0))
    .join('\n');
}
