// Alerte par e-mail à chaque nouveau message du formulaire de contact.
//
// Mise en place (voir ADMIN.md, « Recevoir les messages par e-mail ») :
//  1. Créez un compte gratuit sur https://resend.com (avec l'adresse qui doit recevoir les alertes).
//  2. Supabase > Edge Functions : déployez cette fonction (nom : notify-message).
//  3. Secrets de la fonction : RESEND_API_KEY, NOTIFY_TO (votre e-mail), WEBHOOK_SECRET (une longue valeur aléatoire).
//  4. Supabase > Database > Webhooks : événement INSERT sur public.contact_messages, vers cette fonction,
//     avec l'en-tête HTTP  x-webhook-secret: <la même valeur que WEBHOOK_SECRET>.
//
// Les secrets restent chez Supabase : ils ne figurent jamais dans le code du site.

const CORS_FREE = { 'Content-Type': 'application/json' };

Deno.serve(async (req: Request) => {
  const secret = Deno.env.get('WEBHOOK_SECRET');
  if (!secret || req.headers.get('x-webhook-secret') !== secret) {
    return new Response(JSON.stringify({ error: 'forbidden' }), { status: 403, headers: CORS_FREE });
  }

  const payload = await req.json().catch(() => null);
  const m = payload?.record;
  if (!m || payload?.type !== 'INSERT' || payload?.table !== 'contact_messages') {
    return new Response(JSON.stringify({ ok: true, ignored: true }), { headers: CORS_FREE });
  }

  const clean = (v: unknown, n: number) => String(v ?? '').replace(/[\r\n]+/g, ' ').slice(0, n);
  const lines = [
    `Nom : ${clean(m.name, 120)}`,
    m.email ? `E-mail : ${clean(m.email, 200)}` : '',
    m.phone ? `Téléphone : ${clean(m.phone, 40)}` : '',
    m.city ? `Ville : ${clean(m.city, 80)}` : '',
    `Objet : ${clean(m.subject, 80)}`,
    '',
    String(m.message ?? '').slice(0, 2000),
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Nature et Vie <onboarding@resend.dev>',
      to: [Deno.env.get('NOTIFY_TO')],
      ...(m.email ? { reply_to: clean(m.email, 200) } : {}),
      subject: `Nouveau message du site : ${clean(m.subject, 80)} — ${clean(m.name, 60)}`,
      text: lines.join('\n'), // texte brut uniquement : rien n'est interprété comme du HTML
    }),
  });

  return new Response(JSON.stringify({ ok: res.ok }), { status: res.ok ? 200 : 502, headers: CORS_FREE });
});
