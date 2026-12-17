// Décalage d'apparition progressif pour une liste (0 = aucun, puis 1 à 5).
// Fonction pure (pas de hook) : doit rester appelable depuis un composant serveur,
// contrairement aux autres exports de components/ui.js (marqué 'use client').
export const stagger = (i) => (i > 0 ? ` nv-o${Math.min(i, 5)}` : '');
