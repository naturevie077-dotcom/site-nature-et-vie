-- ============================================================================
-- Nature et Vie — messages du formulaire de contact (Supabase)
-- À exécuter APRÈS supabase/schema.sql (qui définit public.is_admin()).
-- Le public peut ÉCRIRE un message (jamais en lire un) ; seul l'administrateur
-- validé par le code à 2 étapes les lit, les marque comme lus ou les supprime.
-- ============================================================================

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null default '' check (char_length(email) <= 200),
  phone text not null default '' check (char_length(phone) <= 40),
  city text not null default '' check (char_length(city) <= 80),
  subject text not null default '' check (char_length(subject) <= 80),
  message text not null check (char_length(message) between 1 and 2000),
  -- au moins un moyen de répondre
  constraint contact_has_reply check (email <> '' or phone <> ''),
  -- empreinte (non réversible) de l'adresse IP, pour limiter le spam
  ip_hash text,
  read boolean not null default false
);

alter table public.contact_messages enable row level security;

-- Écriture publique : uniquement l'ajout, sans possibilité de lire, modifier ou supprimer.
drop policy if exists "messages ajout public" on public.contact_messages;
create policy "messages ajout public" on public.contact_messages
  for insert to anon, authenticated
  with check (read = false);  -- ip_hash est toujours (ré)écrit par le déclencheur ci-dessous

drop policy if exists "messages admin" on public.contact_messages;
create policy "messages admin" on public.contact_messages
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Anti-spam : 5 messages par heure et par adresse IP (l'IP n'est jamais stockée, seulement son empreinte).
create or replace function public.limit_contact_messages() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  ip text;
  h text;
begin
  ip := coalesce(
    split_part((current_setting('request.headers', true)::json ->> 'x-forwarded-for'), ',', 1),
    'inconnue'
  );
  h := encode(extensions.digest(ip || ':nature-et-vie', 'sha256'), 'hex');
  if (select count(*) from public.contact_messages
        where ip_hash = h and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'Trop de messages, réessayez plus tard.' using errcode = 'P0001';
  end if;
  new.ip_hash := h;
  return new;
end $$;

create extension if not exists pgcrypto with schema extensions;

drop trigger if exists trg_contact_limit on public.contact_messages;
create trigger trg_contact_limit before insert on public.contact_messages
  for each row execute function public.limit_contact_messages();

-- Réception par e-mail : voir ADMIN.md (section « Recevoir les messages par e-mail »).
