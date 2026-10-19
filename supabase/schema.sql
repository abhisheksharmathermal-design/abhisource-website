-- Run in the Supabase SQL editor. Keep the service-role key server-side only.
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
alter table public.inquiries enable row level security;
-- No policies: anon and authenticated users cannot read or write this private table.
-- The server uses Supabase's service role with RLS bypass.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('inquiry-attachments','inquiry-attachments',false,8388608,array['application/pdf','image/jpeg','image/png','image/webp'])
on conflict(id) do nothing;
-- No public read policy for confidential drawings and catalogues.
