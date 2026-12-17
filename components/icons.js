// Icônes au trait (décoratives : masquées aux lecteurs d'écran, le texte voisin porte le sens).

const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };
const make = (children, extra = {}) => function Icon({ size = 22, ...rest }) {
  return <svg width={size} height={size} {...base} {...extra} {...rest}>{children}</svg>;
};

export const IconPhone = make(<path d="M6 4h4l1 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 1v4a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2z" />);
export const IconWhatsapp = make(
  <>
    <path d="M4 20l1.2-4.2A8 8 0 1 1 8.300 18.900z" />
    <path d="M9 9c0 3 3 6 6 6l1.200-1.300-2-1-1 .8c-.9-.4-1.900-1.400-2.300-2.300l.8-1-1-2z" />
  </>
);
export const IconSearch = make(<><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4 4" /></>);
export const IconUser = make(<><circle cx="12" cy="8.500" r="3.500" /><path d="M5 20c0-3.800 3.100-6 7-6s7 2.200 7 6" /></>);
export const IconBag = make(<><path d="M5 8h14l-1.200 11H6.200L5 8z" /><path d="M9 8V6.500a3 3 0 0 1 6 0V8" /></>);
export const IconMenu = make(<path d="M4 7h16M4 12h16M4 17h16" />);
export const IconClose = make(<path d="M6 6l12 12M18 6L6 18" />);
export const IconChevron = make(<path d="M9 6l6 6-6 6" />);
export const IconChevronDown = make(<path d="M6 9l6 6 6-6" />);
export const IconTruck = make(<><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7" /><circle cx="7" cy="17" r="1.800" /><circle cx="17" cy="17" r="1.800" /></>);
export const IconShield = make(<><path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z" /><path d="M9 12l2 2 4-4" /></>);
export const IconChat = make(<path d="M5 5h14v10H10l-4 4v-4H5z" />);
export const IconLeaf = make(<><path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z" /><path d="M5 19l8-8" /></>);
export const IconDoc = make(<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>);
export const IconLock = make(<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>);
export const IconMail = make(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>);
export const IconPin = make(<><path d="M12 21s-6.500-5.500-6.500-11a6.500 6.500 0 0 1 13 0c0 5.500-6.500 11-6.500 11z" /><circle cx="12" cy="10" r="2.300" /></>);
export const IconPlus = make(<path d="M12 5v14M5 12h14" />);
export const IconMinus = make(<path d="M5 12h14" />);

export const SOCIAL_ICONS = {
  facebook: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.500 21v-8h2.700l.5-3.200h-3.200V7.900c0-.9.4-1.700 1.800-1.700h1.500V3.400S15.500 3.200 14.300 3.200c-2.600 0-4.100 1.500-4.100 4.200v2.400H7.500V13h2.700v8z" /></svg>,
  tiktok: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.600 3h-3v12.300a2.600 2.600 0 1 1-2.600-2.600c.3 0 .6 0 .8.1V9.700a5.700 5.700 0 1 0 4.800 5.600V9a6.700 6.700 0 0 0 3.900 1.300V7.300A3.900 3.900 0 0 1 16.600 3z" /></svg>,
  instagram: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.200" cy="6.800" r="0.800" fill="currentColor" /></svg>,
  youtube: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="2.500" y="5.500" width="19" height="13" rx="4" /><path d="M10 9.200v5.600l5-2.800z" fill="currentColor" /></svg>,
};
