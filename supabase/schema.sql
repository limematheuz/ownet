-- =============================================================================
-- Ownet (ownet.es) — Supabase Schema, Hardened RLS Policies & Storage Bucket
-- Execute this script in the Supabase SQL Editor.
-- =============================================================================

-- Enable pgcrypto for gen_random_uuid() if not already active
create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Reviews Table (Google & Web client reviews with moderation queue)
-- -----------------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  role text not null default 'Cliente',
  town text not null default 'L''Escala',
  service_tag text not null,
  rating int not null default 5 check (rating >= 1 and rating <= 5),
  quote text not null,
  highlight text,
  source text not null default 'web' check (source in ('google', 'web')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists reviews_status_created_idx
  on public.reviews (status, created_at desc);

alter table public.reviews enable row level security;

grant select, insert on table public.reviews to anon;
grant select, insert, update, delete on table public.reviews to authenticated;

-- Public policies: allow both anon and authenticated visitors
drop policy if exists "Public can view approved reviews" on public.reviews;
create policy "Public can view approved reviews"
  on public.reviews
  for select
  to anon, authenticated
  using (status = 'approved');

drop policy if exists "Public can submit pending web reviews" on public.reviews;
create policy "Public can submit pending web reviews"
  on public.reviews
  for insert
  to anon, authenticated
  with check (status = 'pending' and source = 'web');

-- Admin policies on public.reviews (strictly app_metadata.role = 'admin')
drop policy if exists "Authenticated admins have full access to reviews" on public.reviews;
drop policy if exists "Authenticated admins can select all reviews" on public.reviews;
drop policy if exists "Authenticated admins can insert reviews" on public.reviews;
drop policy if exists "Authenticated admins can update reviews" on public.reviews;
drop policy if exists "Authenticated admins can delete reviews" on public.reviews;

create policy "Authenticated admins can select all reviews"
  on public.reviews
  for select
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

create policy "Authenticated admins can insert reviews"
  on public.reviews
  for insert
  to authenticated
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

create policy "Authenticated admins can update reviews"
  on public.reviews
  for update
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'))
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

create policy "Authenticated admins can delete reviews"
  on public.reviews
  for delete
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

-- -----------------------------------------------------------------------------
-- 2. Gallery Photos Table (WebP work photos uploaded via /admin)
-- -----------------------------------------------------------------------------
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  service_id text not null default 'turisticos',
  town text not null default 'L''Escala',
  image_url text not null,
  storage_path text,
  width int,
  height int,
  original_kb int,
  webp_kb int,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists gallery_photos_published_created_idx
  on public.gallery_photos (published, created_at desc);

alter table public.gallery_photos enable row level security;

grant select on table public.gallery_photos to anon;
grant select, insert, update, delete on table public.gallery_photos to authenticated;

drop policy if exists "Public can view published gallery photos" on public.gallery_photos;
create policy "Public can view published gallery photos"
  on public.gallery_photos
  for select
  to anon, authenticated
  using (published = true);

-- Admin policies on public.gallery_photos (strictly app_metadata.role = 'admin')
drop policy if exists "Authenticated admins have full access to gallery photos" on public.gallery_photos;
drop policy if exists "Authenticated admins can select all gallery photos" on public.gallery_photos;
drop policy if exists "Authenticated admins can insert gallery photos" on public.gallery_photos;
drop policy if exists "Authenticated admins can update gallery photos" on public.gallery_photos;
drop policy if exists "Authenticated admins can delete gallery photos" on public.gallery_photos;

create policy "Authenticated admins can select all gallery photos"
  on public.gallery_photos
  for select
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

create policy "Authenticated admins can insert gallery photos"
  on public.gallery_photos
  for insert
  to authenticated
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

create policy "Authenticated admins can update gallery photos"
  on public.gallery_photos
  for update
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'))
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

create policy "Authenticated admins can delete gallery photos"
  on public.gallery_photos
  for delete
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

-- -----------------------------------------------------------------------------
-- 3. Storage Bucket: ownet-photos (public read, admin-only write)
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('ownet-photos', 'ownet-photos', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read access for ownet-photos" on storage.objects;
create policy "Public read access for ownet-photos"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'ownet-photos');

drop policy if exists "Authenticated upload to ownet-photos" on storage.objects;
create policy "Authenticated upload to ownet-photos"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'ownet-photos'
    and (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  );

drop policy if exists "Authenticated update in ownet-photos" on storage.objects;
create policy "Authenticated update in ownet-photos"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'ownet-photos'
    and (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  )
  with check (
    bucket_id = 'ownet-photos'
    and (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  );

drop policy if exists "Authenticated delete from ownet-photos" on storage.objects;
create policy "Authenticated delete from ownet-photos"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'ownet-photos'
    and (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  );

-- -----------------------------------------------------------------------------
-- 4. Before/After Showcase Cases (editable from /admin with WebP upload)
-- -----------------------------------------------------------------------------
create table if not exists public.before_after_cases (
  case_id text primary key check (case_id in ('coastal', 'obra', 'turistico')),
  before_image_url text not null,
  before_storage_path text,
  after_image_url text not null,
  after_storage_path text,
  updated_at timestamptz not null default now()
);

alter table public.before_after_cases enable row level security;

grant select on table public.before_after_cases to anon;
grant select, insert, update, delete on table public.before_after_cases to authenticated;

drop policy if exists "Public can view before_after_cases" on public.before_after_cases;
create policy "Public can view before_after_cases"
  on public.before_after_cases
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admins can insert before_after_cases" on public.before_after_cases;
create policy "Authenticated admins can insert before_after_cases"
  on public.before_after_cases
  for insert
  to authenticated
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

drop policy if exists "Authenticated admins can update before_after_cases" on public.before_after_cases;
create policy "Authenticated admins can update before_after_cases"
  on public.before_after_cases
  for update
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'))
  with check ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

drop policy if exists "Authenticated admins can delete before_after_cases" on public.before_after_cases;
create policy "Authenticated admins can delete before_after_cases"
  on public.before_after_cases
  for delete
  to authenticated
  using ((((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'));

insert into public.before_after_cases (case_id, before_image_url, after_image_url)
values
  ('coastal', '/images/ba-coastal-before.jpg', '/images/ba-coastal-after.jpg'),
  ('obra', '/images/ba-obra-before.jpg', '/images/ba-obra-after.jpg'),
  ('turistico', '/images/ba-turistico-before.jpg', '/images/ba-turistico-after.jpg')
on conflict (case_id) do nothing;

-- -----------------------------------------------------------------------------
-- 5. Grant Admin Role to Ownet Admin User (run after creating user in Auth)
-- -----------------------------------------------------------------------------
-- UPDATE auth.users
-- SET raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- WHERE email = 'ownet.contacto@gmail.com'
-- RETURNING id, email, raw_app_meta_data;
