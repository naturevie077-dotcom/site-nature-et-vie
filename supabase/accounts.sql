-- ============================================================================
-- Nature et Vie — comptes clients et commandes (Supabase)
-- À exécuter APRÈS supabase/schema.sql (qui définit public.is_admin()).
--
-- Avant : Authentication > Sign In / Providers > Email :
--   - activez « Allow new users to sign up » (les clients créent leur compte) ;
--   - laissez « Confirm email » activé (le client confirme son adresse) ;
--   - longueur minimale du mot de passe : 12.
-- Les clients n'ont AUCUN accès à l'administration : elle exige une ligne dans public.admins
-- ET la validation à 2 étapes (voir public.is_admin()).
-- ============================================================================

-- ───────── Profils clients (un par compte) ─────────
create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  phone text not null default '' check (char_length(phone) <= 40),
  city text not null default '' check (char_length(city) <= 80),
  address text not null default '' check (char_length(address) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profil lecture personnelle" on public.profiles;
create policy "profil lecture personnelle" on public.profiles
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists "profil ajout personnel" on public.profiles;
create policy "profil ajout personnel" on public.profiles
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "profil modification personnelle" on public.profiles;
create policy "profil modification personnelle" on public.profiles
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.touch_profiles() returns trigger
language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

drop trigger if exists trg_profiles_touch on public.profiles;
create trigger trg_profiles_touch before update on public.profiles
  for each row execute function public.touch_profiles();

-- ───────── Commandes ─────────
-- Une commande est enregistrée ici, puis envoyée par le client sur WhatsApp à un conseiller.
-- Le public (et les clients connectés) peut AJOUTER une commande ; chaque client lit seulement les siennes ;
-- l'administrateur lit tout et change le statut.
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique check (ref ~ '^NV-[0-9]{6}-[A-Z0-9]{4}$'),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 6 and 40),
  email text not null default '' check (char_length(email) <= 200),
  city text not null check (char_length(city) between 1 and 80),
  address text not null check (char_length(address) between 1 and 300),
  note text not null default '' check (char_length(note) <= 1000),
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 50),
  total integer not null check (total >= 0 and total < 100000000),
  status text not null default 'new' check (status in ('new', 'confirmed', 'delivered', 'cancelled')),
  channel text not null default 'whatsapp' check (channel in ('whatsapp', 'online')),
  ip_hash text
);

create index if not exists orders_user_idx on public.orders (user_id, created_at desc);
create index if not exists orders_created_idx on public.orders (created_at desc);

alter table public.orders enable row level security;

drop policy if exists "commandes ajout" on public.orders;
create policy "commandes ajout" on public.orders
  for insert to anon, authenticated
  with check (status = 'new' and (user_id is null or user_id = auth.uid()));

drop policy if exists "commandes lecture" on public.orders;
create policy "commandes lecture" on public.orders
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists "commandes admin modification" on public.orders;
create policy "commandes admin modification" on public.orders
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "commandes admin suppression" on public.orders;
create policy "commandes admin suppression" on public.orders
  for delete to authenticated using (public.is_admin());

-- Anti-abus : 8 commandes par heure et par adresse IP (l'IP n'est jamais stockée, seulement son empreinte).
create extension if not exists pgcrypto with schema extensions;

create or replace function public.limit_orders() returns trigger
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
  if (select count(*) from public.orders
        where ip_hash = h and created_at > now() - interval '1 hour') >= 8 then
    raise exception 'Trop de commandes, réessayez plus tard.' using errcode = 'P0001';
  end if;
  new.ip_hash := h;
  return new;
end $$;

drop trigger if exists trg_orders_limit on public.orders;
create trigger trg_orders_limit before insert on public.orders
  for each row execute function public.limit_orders();

drop trigger if exists trg_orders_audit on public.orders;
create trigger trg_orders_audit after update or delete on public.orders
  for each row execute function public.log_change();
