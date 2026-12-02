-- 선택 사항: 향후 Supabase 연동용 기본 스키마
-- 먼저 Supabase SQL Editor에서 실행한 뒤, Auth 및 RLS 정책을 별도로 구성하세요.
create table if not exists public.characters (
  id text primary key,
  name text not null,
  subtitle text,
  tag text,
  summary text,
  profile text,
  background text,
  abilities text,
  relations text,
  image text,
  updated_at timestamptz not null default now()
);

create table if not exists public.world_documents (
  id text primary key,
  title text not null,
  category text,
  content text not null,
  updated_at timestamptz not null default now()
);

alter table public.characters enable row level security;
alter table public.world_documents enable row level security;

-- 공개 읽기만 허용하는 정책 예시.
create policy "Public can read characters" on public.characters
for select using (true);
create policy "Public can read world documents" on public.world_documents
for select using (true);

-- 주의: 누구나 쓰기 가능한 정책은 만들지 않았습니다.
-- 관리자 쓰기 정책은 Supabase Auth 사용자/관리자 role을 정한 뒤 추가하세요.
