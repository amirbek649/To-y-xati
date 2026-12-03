-- O'zbekcha to'y taklifnomasi — RSVP ma'lumotlar bazasi sxemasi
-- Ushbu SQL ni Supabase Dashboard -> SQL Editor bo'limida ishga tushiring.

create extension if not exists pgcrypto;

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_key text not null unique,
  name text not null check (char_length(name) between 3 and 100),
  attending boolean not null,
  guests int not null default 1 check (guests between 0 and 10),
  note text check (note is null or char_length(note) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_rsvps_updated_at on public.rsvps (updated_at desc);

-- Row Level Security yoqilgan; ochiq (anon) siyosat berilmagan.
-- Ma'lumotlarni faqat server (SUPABASE_SERVICE_ROLE_KEY) orqali yozish va o'qish mumkin.
alter table public.rsvps enable row level security;
