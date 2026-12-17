'use client';

import { useEffect, useId, useRef, useState } from 'react';

// Vérification « je ne suis pas un robot », sans service externe ni cookie :
//  1. une petite question de calcul (facile pour une personne, bloquante pour un robot simple) ;
//  2. un champ piège invisible (un robot le remplit, une personne jamais) ;
//  3. un délai minimal entre l'affichage du formulaire et son envoi.
// La base de données limite aussi le nombre d'envois par adresse (voir supabase/accounts.sql).
//
// Usage :  const human = useHumanCheck();   …   {human.field}   …   const err = human.check(); if (err) …
export function useHumanCheck() {
  const id = useId();
  const [q, setQ] = useState(null); // { a, b }
  const [answer, setAnswer] = useState('');
  const [trap, setTrap] = useState('');
  const shownAt = useRef(0);

  const renew = () => {
    setQ({ a: 2 + Math.floor(Math.random() * 8), b: 2 + Math.floor(Math.random() * 8) });
    setAnswer('');
  };

  useEffect(() => {
    renew();
    shownAt.current = Date.now();
  }, []);

  function check() {
    if (trap) return 'Envoi refusé.';
    if (!q || Number(answer.trim()) !== q.a + q.b) {
      renew();
      return 'Vérification incorrecte : répondez à la petite question de calcul.';
    }
    if (Date.now() - shownAt.current < 2500) return 'Un instant, puis réessayez.';
    return '';
  }

  const field = (
    <div className="human">
      <label htmlFor={`${id}-human`} className="human-label">
        Vérification : combien font <strong>{q ? `${q.a} + ${q.b}` : '… + …'}</strong> ?
      </label>
      <input
        id={`${id}-human`}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={3}
        value={answer}
        onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ''))}
        required
        aria-describedby={`${id}-human-note`}
      />
      <small id={`${id}-human-note`}>Cette question nous permet de nous assurer que vous n’êtes pas un robot.</small>
      {/* Champ piège : invisible, jamais rempli par une vraie personne */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor={`${id}-trap`}>Ne pas remplir</label>
        <input id={`${id}-trap`} type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
    </div>
  );

  return { field, check, renew };
}
