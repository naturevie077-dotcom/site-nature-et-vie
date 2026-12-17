'use client';

import { hasPhone, phoneText } from '@/lib/site';
import { IconPhone, IconWhatsapp } from '../icons';
import { useSite } from '../SiteProvider';
import ContactMenu from './ContactMenu';

// Bandeau bordeaux tout en haut : message de la maison et numéro (appel et WhatsApp).
export default function TopBar() {
  const { site } = useSite();
  return (
    <div className="topbar">
      <div className="topbar-in">
        {site.announcement ? <p className="topbar-msg">{site.announcement}</p> : <span />}
        <ContactMenu className="topbar-contact" place="down-end" label="Appeler ou écrire sur WhatsApp">
          <IconPhone size={16} />
          <IconWhatsapp size={16} />
          <span>{hasPhone(site) ? phoneText(site) : 'Nous joindre'}</span>
        </ContactMenu>
      </div>
    </div>
  );
}
