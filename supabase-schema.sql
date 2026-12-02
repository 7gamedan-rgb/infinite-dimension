-- INFINITE DIMENSION Supabase schema. Run in Supabase SQL Editor.
-- Public read; only UUIDs listed in admin_users may write.
create table if not exists public.characters (id text primary key, name text not null, subtitle text, tag text, summary text, profile text, background text, abilities text, relations text, image text, updated_at timestamptz not null default now());
create table if not exists public.world_documents (id text primary key, title text not null, category text, content text not null, updated_at timestamptz not null default now());
create table if not exists public.admin_users (user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz not null default now());
alter table public.characters enable row level security;
alter table public.world_documents enable row level security;
alter table public.admin_users enable row level security;
drop policy if exists "Public can read characters" on public.characters;
drop policy if exists "Admins can insert characters" on public.characters;
drop policy if exists "Admins can update characters" on public.characters;
drop policy if exists "Admins can delete characters" on public.characters;
drop policy if exists "Public can read world documents" on public.world_documents;
drop policy if exists "Admins can insert world documents" on public.world_documents;
drop policy if exists "Admins can update world documents" on public.world_documents;
drop policy if exists "Admins can delete world documents" on public.world_documents;
drop policy if exists "Admins can read own admin record" on public.admin_users;
create policy "Public can read characters" on public.characters for select using (true);
create policy "Admins can insert characters" on public.characters for insert to authenticated with check (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Admins can update characters" on public.characters for update to authenticated using (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Admins can delete characters" on public.characters for delete to authenticated using (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Public can read world documents" on public.world_documents for select using (true);
create policy "Admins can insert world documents" on public.world_documents for insert to authenticated with check (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Admins can update world documents" on public.world_documents for update to authenticated using (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Admins can delete world documents" on public.world_documents for delete to authenticated using (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Admins can read own admin record" on public.admin_users for select to authenticated using (user_id=(select auth.uid()));
-- After creating an admin user in Authentication > Users, register its UUID:
-- insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');
