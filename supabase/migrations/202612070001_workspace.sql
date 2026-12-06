begin;
create table if not exists public.workspace_records (
 owner_id uuid not null references auth.users(id) on delete cascade,
 namespace text not null check(namespace in ('manik-writing','manik-production','manik-sets','manik-community')),
 id text not null check(length(id) between 1 and 200),
 payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<12000000),
 revision integer not null default 1 check(revision>0),
 updated_at timestamptz not null default now(),
 primary key(owner_id,namespace,id)
);
alter table public.workspace_records enable row level security;
create policy "Owner reads workspace" on public.workspace_records for select to authenticated using(owner_id=(select auth.uid()));
-- Writes go through a revision-checked function; direct writes are revoked.
revoke all on public.workspace_records from anon,authenticated;
grant select on public.workspace_records to authenticated;
create or replace function public.save_workspace_record(p_namespace text,p_id text,p_payload jsonb,p_expected integer) returns integer
language plpgsql security definer set search_path='' as $$
declare next_revision integer; uid uuid:=auth.uid();
begin
 if uid is null then raise exception 'Sign in to save';end if;
 if p_expected is null or p_expected<0 then raise exception 'Invalid revision';end if;
 if p_expected=0 then
  insert into public.workspace_records(owner_id,namespace,id,payload,revision) values(uid,p_namespace,p_id,p_payload,1) on conflict do nothing returning revision into next_revision;
 else
  update public.workspace_records set payload=p_payload,revision=revision+1,updated_at=now() where owner_id=uid and namespace=p_namespace and id=p_id and revision=p_expected returning revision into next_revision;
 end if;
 if next_revision is null then raise exception 'A newer cloud revision exists. Export this copy before reloading.' using errcode='40001';end if;
 return next_revision;
end $$;
revoke all on function public.save_workspace_record(text,text,jsonb,integer) from public,anon;
grant execute on function public.save_workspace_record(text,text,jsonb,integer) to authenticated;

create table if not exists public.ai_usage (
 owner_id uuid not null references auth.users(id) on delete cascade,
 usage_day date not null default current_date,
 requests integer not null default 0,
 primary key(owner_id,usage_day)
);
alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon,authenticated;
create or replace function public.consume_ai_request() returns boolean language plpgsql security definer set search_path='' as $$
declare n integer;uid uuid:=auth.uid();
begin
 if uid is null then return false;end if;
 insert into public.ai_usage(owner_id,usage_day,requests) values(uid,current_date,1)
 on conflict(owner_id,usage_day) do update set requests=public.ai_usage.requests+1 where public.ai_usage.requests<20
 returning requests into n;
 return n is not null;
end $$;
revoke all on function public.consume_ai_request() from public,anon;
grant execute on function public.consume_ai_request() to authenticated;

insert into storage.buckets(id,name,public,file_size_limit) values('workspace-assets','workspace-assets',false,8388608) on conflict(id) do nothing;
create policy "Owner reads attachments" on storage.objects for select to authenticated using(bucket_id='workspace-assets' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "Owner uploads attachments" on storage.objects for insert to authenticated with check(bucket_id='workspace-assets' and (storage.foldername(name))[1]=(select auth.uid())::text);
commit;
