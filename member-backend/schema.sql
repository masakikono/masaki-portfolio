-- Dedicated Supabase project for STORK. Run only after approval. No service-role key in app.
begin;
create schema stork_private;
revoke all on schema stork_private from public,anon,authenticated;
grant usage on schema stork_private to authenticated;
-- Default to private testing until the operator completes real OAuth tests.
create table stork_private.launch_state(id boolean primary key check(id), public_enabled boolean not null default false);
insert into stork_private.launch_state(id,public_enabled) values(true,false);
create table stork_private.test_email_hashes(email_hash text primary key check(email_hash ~ '^[0-9a-f]{64}$'));
revoke all on stork_private.launch_state,stork_private.test_email_hashes from public,anon,authenticated;
alter table stork_private.launch_state enable row level security;
alter table stork_private.test_email_hashes enable row level security;

-- Supabase JWTs can remain valid until expiry after logout; require an existing
-- server-side session and a non-anonymous account for every protected operation.
create function stork_private.active_session() returns boolean
language sql stable security definer set search_path='' as $$
 select exists (
  select 1 from auth.sessions s join auth.users u on u.id=s.user_id
  where s.user_id=auth.uid()
    and s.id::text=(auth.jwt()->>'session_id')
    and (s.not_after is null or s.not_after>now())
    and not u.is_anonymous and u.deleted_at is null
    and u.email_confirmed_at is not null and u.raw_app_meta_data->>'provider'='google'
    and (u.banned_until is null or u.banned_until<=now())
    and ((select public_enabled from stork_private.launch_state where id=true) is true
       or exists(select 1 from stork_private.test_email_hashes t where t.email_hash=pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(pg_catalog.lower(u.email),'UTF8')),'hex')))
 )
$$;
revoke all on function stork_private.active_session() from public,anon,authenticated;
grant execute on function stork_private.active_session() to authenticated;

create table public.member_records (
 user_id uuid not null references auth.users(id) on delete cascade,
 id text not null check (id ~ '^[A-Za-z0-9_-]{1,110}$'),
 kind text not null check (kind in ('ey','roast','brew','cup')),
 title text not null check (char_length(title) between 1 and 140),
 payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<=16000),
 created_at timestamptz not null default now(),
 primary key(user_id,id)
);
alter table public.member_records enable row level security;
alter table public.member_records force row level security;
revoke all on public.member_records from public,anon,authenticated;
grant select,delete on public.member_records to authenticated;
grant insert(user_id,id,kind,title,payload) on public.member_records to authenticated;
create index member_records_user_created on public.member_records(user_id,created_at desc);
create policy records_read on public.member_records for select to authenticated using ((select auth.uid())=user_id and (select stork_private.active_session()));
create policy records_create on public.member_records for insert to authenticated with check ((select auth.uid())=user_id and (select stork_private.active_session()));
create policy records_delete on public.member_records for delete to authenticated using ((select auth.uid())=user_id and (select stork_private.active_session()));
create function stork_private.stork_quota() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.user_id is distinct from auth.uid() or not stork_private.active_session() then
  raise exception 'Unauthorized' using errcode='42501';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('stork-global-quota-v1',0));
 if (select count(*) from public.member_records)>=2500 and not exists(select 1 from public.member_records where user_id=new.user_id and id=new.id) then
  raise exception 'Storage limit reached' using errcode='23514';
 end if;
 if (select count(*) from public.member_records where user_id=new.user_id)>=200 and not exists(select 1 from public.member_records where user_id=new.user_id and id=new.id) then
  raise exception 'Record limit reached' using errcode='23514';
 end if;
 return new;
end $$;
revoke all on function stork_private.stork_quota() from public,anon,authenticated;
create trigger stork_record_quota before insert on public.member_records for each row execute function stork_private.stork_quota();
create table public.member_preferences (
 user_id uuid primary key references auth.users(id) on delete cascade,
 subscribed boolean not null default false,
 consent_at timestamptz,
 consent_version text,
 updated_at timestamptz not null default now()
);
alter table public.member_preferences enable row level security;
alter table public.member_preferences force row level security;
revoke all on public.member_preferences from public,anon,authenticated;
grant select on public.member_preferences to authenticated;
create policy own_pref on public.member_preferences for select to authenticated using ((select auth.uid())=user_id and (select stork_private.active_session()));
create function stork_private.set_stork_subscription(opt_in boolean) returns void language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid();
begin
 if uid is null or not stork_private.active_session() or opt_in is null then raise exception 'Unauthorized'; end if;
 insert into public.member_preferences(user_id,subscribed,consent_at,consent_version,updated_at)
 values(uid,opt_in,case when opt_in then now() else null end,case when opt_in then 'stork-email-v1' else null end,now())
 on conflict(user_id) do update set subscribed=excluded.subscribed,consent_at=case when excluded.subscribed then excluded.consent_at else member_preferences.consent_at end,consent_version=case when excluded.subscribed then excluded.consent_version else member_preferences.consent_version end,updated_at=now();
end $$;
revoke all on function stork_private.set_stork_subscription(boolean) from public,anon,authenticated;
grant execute on function stork_private.set_stork_subscription(boolean) to authenticated;
create function public.set_stork_subscription(opt_in boolean) returns void
language sql security invoker set search_path='' as $$
 select stork_private.set_stork_subscription(opt_in)
$$;
revoke all on function public.set_stork_subscription(boolean) from public,anon,authenticated;
grant execute on function public.set_stork_subscription(boolean) to authenticated;
create function stork_private.delete_stork_account() returns void language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid();
begin
 if uid is null or not stork_private.active_session() then raise exception 'Unauthorized';end if;
 delete from auth.sessions where user_id=uid;
 delete from auth.users where id=uid;
end $$;
revoke all on function stork_private.delete_stork_account() from public,anon,authenticated;
grant execute on function stork_private.delete_stork_account() to authenticated;
create function public.delete_stork_account() returns void
language sql security invoker set search_path='' as $$
 select stork_private.delete_stork_account()
$$;
revoke all on function public.delete_stork_account() from public,anon,authenticated;
grant execute on function public.delete_stork_account() to authenticated;
-- Public RPC is invoker-only; the privileged check lives outside the Data API schema.
create function public.stork_session_active() returns boolean
language sql stable security invoker set search_path='' as $$
 select stork_private.active_session()
$$;
revoke all on function public.stork_session_active() from public,anon,authenticated;
grant execute on function public.stork_session_active() to authenticated;
commit;
