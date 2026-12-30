-- Anushri Charitable Trust: initial Supabase schema.
-- Run only after reviewing the project and configuring Supabase credentials.
-- Public content is readable; only authenticated administrators may mutate content.
create extension if not exists pgcrypto;

create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  institution text not null check (institution in ('trust', 'academy', 'school')),
  description text,
  cover_path text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_assets (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references public.gallery_albums(id) on delete set null,
  storage_path text not null unique,
  alt_text text not null,
  caption text,
  institution text not null check (institution in ('trust', 'academy', 'school')),
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  approved_for_publication boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed'))
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text,
  donor_email text,
  donor_phone text,
  amount_paise integer not null check (amount_paise > 0),
  currency text not null default 'INR',
  provider text not null default 'razorpay',
  provider_order_id text unique,
  provider_payment_id text unique,
  status text not null default 'created' check (status in ('created', 'pending', 'paid', 'failed', 'refunded')),
  receipt_number text unique,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('super_admin', 'content_editor', 'finance_admin')),
  created_at timestamptz not null default now()
);

alter table public.gallery_albums enable row level security;
alter table public.gallery_assets enable row level security;
alter table public.enquiries enable row level security;
alter table public.donations enable row level security;
alter table public.admin_profiles enable row level security;

create policy "Public can view published albums"
on public.gallery_albums for select to anon, authenticated
using (published = true);

create policy "Public can view approved gallery assets"
on public.gallery_assets for select to anon, authenticated
using (approved_for_publication = true);

create policy "Admins manage albums"
on public.gallery_albums for all to authenticated
using (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid()) and p.role in ('super_admin','content_editor')))
with check (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid()) and p.role in ('super_admin','content_editor')));

create policy "Admins manage gallery assets"
on public.gallery_assets for all to authenticated
using (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid()) and p.role in ('super_admin','content_editor')))
with check (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid()) and p.role in ('super_admin','content_editor')));

create policy "Public can submit enquiries"
on public.enquiries for insert to anon, authenticated
with check (length(name) between 2 and 120 and length(subject) between 2 and 160 and length(message) between 10 and 5000);

create policy "Admins view enquiries"
on public.enquiries for select to authenticated
using (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid())));

create policy "Finance admins view donations"
on public.donations for select to authenticated
using (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid()) and p.role in ('super_admin','finance_admin')));

create policy "Finance admins manage donations"
on public.donations for update to authenticated
using (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid()) and p.role in ('super_admin','finance_admin')))
with check (exists (select 1 from public.admin_profiles p where p.user_id = (select auth.uid()) and p.role in ('super_admin','finance_admin')));

create policy "Users can read their own admin profile"
on public.admin_profiles for select to authenticated
using (user_id = (select auth.uid()));

-- Storage buckets:
-- 1. trust-gallery-pending: PRIVATE; uploads need authenticated admin role.
-- 2. trust-gallery-public: PUBLIC only for assets approved for publication.
-- Configure Storage policies in Supabase after creating these buckets.

-- Explicit grants for the exposed public schema; RLS above controls row access.
grant select on public.gallery_albums to anon, authenticated;
grant select, insert, update, delete on public.gallery_albums to authenticated;
grant select on public.gallery_assets to anon, authenticated;
grant select, insert, update, delete on public.gallery_assets to authenticated;
grant insert on public.enquiries to anon, authenticated;
grant select, update on public.enquiries to authenticated;
grant select, update on public.donations to authenticated;
grant select on public.admin_profiles to authenticated;
