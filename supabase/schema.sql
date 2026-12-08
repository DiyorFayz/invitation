-- ============================================================================
-- Avtomatlashtirilgan Elektron To'y Taklifnomalari Platformasi (Micro-SaaS)
-- Supabase PostgreSQL Sxemasi
-- ============================================================================

-- UUID generatsiyasi uchun extension
create extension if not exists "pgcrypto";

-- 1. Invitations jadvali
create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  manage_token text not null,
  tier text not null check (tier in ('standard', 'premium', 'vip')),
  template_id text not null check (
    template_id in (
      'std_1', 'std_2', 'std_3',
      'prm_1', 'prm_2', 'prm_3',
      'vip_1', 'vip_2', 'vip_3'
    )
  ),
  price integer not null check (price in (50000, 100000, 120000)),
  is_paid boolean not null default false,
  groom_name text not null,
  bride_name text not null,
  wedding_date timestamptz not null,
  restaurant_name text not null,
  map_url text not null,
  invitation_text text not null,
  images jsonb not null default '[]'::jsonb,
  music_url text,
  timeline jsonb,
  payment_provider text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_invitations_slug on public.invitations (slug);
create index if not exists idx_invitations_is_paid on public.invitations (is_paid);

-- 2. RSVPs jadvali
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  guest_name text not null,
  will_attend boolean not null,
  guests_count integer not null default 1 check (guests_count >= 1 and guests_count <= 20),
  message text,
  created_at timestamptz not null default now()
);

create index if not exists idx_rsvps_invitation_id on public.rsvps (invitation_id);

-- 3. To'lov tranzaksiyalari jadvali (Click & Payme idempotency uchun)
create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  provider text not null check (provider in ('click', 'payme', 'demo')),
  external_id text not null,
  amount integer not null,
  state integer not null default 1, -- 1: created, 2: completed, -1: cancelled before, -2: cancelled after
  create_time bigint,
  perform_time bigint,
  cancel_time bigint,
  reason integer,
  raw_payload jsonb,
  created_at timestamptz not null default now(),
  unique (provider, external_id)
);

create index if not exists idx_payment_tx_invitation on public.payment_transactions (invitation_id);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.invitations enable row level security;
alter table public.rsvps enable row level security;
alter table public.payment_transactions enable row level security;

-- Eslatma: Backend API marshrutlari SUPABASE_SERVICE_ROLE_KEY orqali ishlaydi (RLS bypass).
-- Ommaviy (anon) foydalanuvchilar to'g'ridan-to'g'ri manage_token ni o'qiy olmasligi uchun
-- barcha o'qish/yozish Next.js API va Server Componentlar orqali boshqariladi.

-- ============================================================================
-- Supabase Storage Bucket (Rasmlar va audio fayllar uchun)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'invitation-media',
  'invitation-media',
  true,
  5242880, -- 5MB (audio uchun; rasmlar brauzerda max 500KB .webp ga siqiladi)
  array['image/webp', 'image/jpeg', 'image/png', 'audio/mpeg', 'audio/mp3', 'audio/ogg', 'audio/wav']
)
on conflict (id) do nothing;

-- Storage ommaviy o'qish va yuklash siyosatlari
drop policy if exists "Public Read Invitation Media" on storage.objects;
create policy "Public Read Invitation Media"
  on storage.objects for select
  using (bucket_id = 'invitation-media');

drop policy if exists "Anon Upload Invitation Media" on storage.objects;
create policy "Anon Upload Invitation Media"
  on storage.objects for insert
  with check (bucket_id = 'invitation-media');
