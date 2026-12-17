'use client';

import { IconWhatsapp } from '../icons';
import ContactMenu from './ContactMenu';

// Bulle fixe en bas à droite : au survol ou au toucher, appeler ou écrire sur WhatsApp.
export default function FloatingContact() {
  return (
    <div className="fc">
      <ContactMenu className="fc-menu" place="up-end" label="Appeler ou écrire sur WhatsApp">
        <IconWhatsapp size={26} />
      </ContactMenu>
    </div>
  );
}
