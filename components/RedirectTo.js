'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Redirige le visiteur vers une autre page (ancienne adresse -> nouvelle adresse).
export default function RedirectTo({ to }) {
  const router = useRouter();
  useEffect(() => { router.replace(to + window.location.hash); }, [router, to]);
  return null;
}
