begin;
create table if not exists public.screenplay_listings (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 details jsonb not null check(jsonb_typeof(details)='object' and octet_length(details::text)<40000 and not(details ? 'snapshot')),
 published boolean not null default false,
 created_at timestamptz not null default now()
);
create index if not exists screenplay_listings_owner on public.screenplay_listings(owner_id);
alter table public.screenplay_listings enable row level security;
revoke all on public.screenplay_listings from anon,authenticated;
grant select on public.screenplay_listings to anon,authenticated;
grant insert,update,delete on public.screenplay_listings to authenticated;
create policy "Published catalogue" on public.screenplay_listings for select using(published or owner_id=(select auth.uid()));
create policy "Writer publishes own listing" on public.screenplay_listings for insert to authenticated with check(owner_id=(select auth.uid()));
create policy "Writer edits own listing" on public.screenplay_listings for update to authenticated using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
create policy "Writer removes own listing" on public.screenplay_listings for delete to authenticated using(owner_id=(select auth.uid()));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('listing-posters','listing-posters',true,4000000,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy "Public listing posters" on storage.objects for select using(bucket_id='listing-posters');
create policy "Writer uploads posters" on storage.objects for insert to authenticated with check(bucket_id='listing-posters' and (storage.foldername(name))[1]=(select auth.uid())::text);
commit;
