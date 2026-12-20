-- Run in the Supabase SQL editor. Keep the service-role key server-side only.
-- Safe to run again: it creates what is missing and adds the RFQ tracking columns to an existing table.
create table if not exists public.inquiries (
 id uuid primary key,
 kind text not null check(kind in ('buyer','manufacturer','contact')),
 contact_name text not null,
 contact_email text not null,
 contact_phone text not null,
 payload jsonb not null,
 attachment_path text,
 created_at timestamptz not null default now()
);

-- RFQ tracking (/rfq/status). `reference` is the 8-character code sent to the buyer.
alter table public.inquiries add column if not exists reference text;
alter table public.inquiries add column if not exists status text not null default 'received';
alter table public.inquiries add column if not exists status_note text;
alter table public.inquiries add column if not exists updated_at timestamptz not null default now();
create unique index if not exists inquiries_reference_key on public.inquiries(reference);

do $$ begin
  alter table public.inquiries add constraint inquiries_status_check check (status in
    ('received','clarifying','sent_to_factories','quotes_shared','ordered','inspection','dispatched','closed'));
exception when duplicate_object then null; end $$;

-- Keep updated_at current whenever you change a row (for example the status) in the Table Editor.
create or replace function public.inquiries_touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists inquiries_touch on public.inquiries;
create trigger inquiries_touch before update on public.inquiries for each row execute function public.inquiries_touch();

alter table public.inquiries enable row level security;
-- No policies: anon and authenticated users cannot read or write this private table.
-- The server uses Supabase's service role with RLS bypass. Status lookups go through /api/rfq-status,
-- which needs both the reference and the buyer's email.

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('inquiry-attachments','inquiry-attachments',false,8388608,array['application/pdf','image/jpeg','image/png','image/webp'])
on conflict(id) do nothing;
-- No public read policy for confidential drawings and catalogues.
