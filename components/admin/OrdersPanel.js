'use client';

import { useCallback, useEffect, useState } from 'react';
import { formatPrice } from '@/lib/catalog';
import { getSupabase } from '@/lib/supabase';

const STATUS = [
  ['new', 'Nouvelle', 'ad-badge--warn'],
  ['confirmed', 'Confirmée', 'ad-badge--ok'],
  ['delivered', 'Livrée', 'ad-badge--ok'],
  ['cancelled', 'Annulée', ''],
];
const label = (s) => STATUS.find((x) => x[0] === s) || [s, s, ''];
const waLink = (phone) => `https://wa.me/${String(phone || '').replace(/\D/g, '')}`;

// Commandes reçues (enregistrées avant l'envoi WhatsApp du client).
export default function OrdersPanel() {
  const [orders, setOrders] = useState(null);
  const [filter, setFilter] = useState('new');
  const [open, setOpen] = useState(null);
  const [msg, setMsg] = useState(null);

  const load = useCallback(async () => {
    const sb = await getSupabase();
    const { data, error } = await sb.from('orders').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) {
      setOrders([]);
      setMsg({ ok: false, text: 'La table des commandes n’est pas encore créée. Exécutez le fichier supabase/accounts.sql (voir ADMIN.md).' });
      return;
    }
    setOrders(data || []);
  }, []);
  useEffect(() => { load(); }, [load]);

  async function setStatus(o, status) {
    const sb = await getSupabase();
    const { error } = await sb.from('orders').update({ status }).eq('id', o.id);
    if (error) return setMsg({ ok: false, text: 'Modification refusée. Reconnectez-vous puis réessayez.' });
    setMsg(null);
    load();
  }

  async function remove(o) {
    if (!window.confirm(`Supprimer définitivement la commande ${o.ref} ?`)) return;
    const sb = await getSupabase();
    const { error } = await sb.from('orders').delete().eq('id', o.id);
    if (error) setMsg({ ok: false, text: 'Suppression refusée.' });
    load();
  }

  const shown = (orders || []).filter((o) => filter === 'all' || o.status === filter);
  const count = (s) => (orders || []).filter((o) => o.status === s).length;

  return (
    <div>
      <div className="ad-head"><h2>Commandes</h2></div>
      <p className="ad-muted">Chaque commande est enregistrée ici dès que le client la valide, puis il l’envoie sur WhatsApp. Confirmez le règlement et la livraison avec lui, puis changez le statut.</p>
      {msg && <p className={msg.ok ? 'ad-ok' : 'ad-error'} role="status">{msg.text}</p>}

      <div className="ad-tabs" role="tablist" aria-label="Filtrer les commandes" style={{ marginBottom: 16 }}>
        {[['new', `Nouvelles (${count('new')})`], ['confirmed', 'Confirmées'], ['delivered', 'Livrées'], ['cancelled', 'Annulées'], ['all', 'Toutes']].map(([v, l]) => (
          <button key={v} role="tab" aria-selected={filter === v} className={`ad-tab${filter === v ? ' is-active' : ''}`} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>

      {orders === null ? <p className="ad-muted">Chargement…</p> : shown.length === 0 ? (
        <p className="ad-muted">Aucune commande dans cette catégorie.</p>
      ) : (
        <div className="ad-list-rows">
          {shown.map((o) => {
            const [, text, cls] = label(o.status);
            const isOpen = open === o.id;
            return (
              <div className="ad-card" key={o.id}>
                <div className="ad-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div>
                    <strong>{o.ref}</strong> <span className={`ad-badge ${cls}`}>{text}</span>
                    <div className="ad-muted">{new Date(o.created_at).toLocaleString('fr-FR')} · {o.name} · {o.city}{o.user_id ? ' · compte client' : ''}</div>
                  </div>
                  <div><strong>{formatPrice(o.total)} FCFA</strong></div>
                </div>
                <p style={{ margin: '8px 0' }}>{(o.items || []).map((i) => `${i.qty} × ${i.name}`).join(', ')}</p>
                {isOpen && (
                  <div className="ad-note">
                    <p><strong>Téléphone :</strong> {o.phone}{o.email ? ` · ${o.email}` : ''}</p>
                    <p><strong>Livraison :</strong> {o.city}, {o.address}</p>
                    {o.note && <p><strong>Précisions :</strong> {o.note}</p>}
                  </div>
                )}
                <div className="ad-row" style={{ flexWrap: 'wrap' }}>
                  <button className="ad-btn" onClick={() => setOpen(isOpen ? null : o.id)}>{isOpen ? 'Masquer' : 'Détails'}</button>
                  <a className="ad-btn" href={waLink(o.phone)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  <a className="ad-btn" href={`tel:${o.phone.replace(/[^\d+]/g, '')}`}>Appeler</a>
                  {o.status === 'new' && <button className="ad-btn ad-btn--primary" onClick={() => setStatus(o, 'confirmed')}>Marquer confirmée</button>}
                  {o.status === 'confirmed' && <button className="ad-btn ad-btn--primary" onClick={() => setStatus(o, 'delivered')}>Marquer livrée</button>}
                  {o.status !== 'cancelled' && o.status !== 'delivered' && <button className="ad-btn" onClick={() => setStatus(o, 'cancelled')}>Annuler</button>}
                  <button className="ad-btn ad-btn--danger" onClick={() => remove(o)}>Supprimer</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
