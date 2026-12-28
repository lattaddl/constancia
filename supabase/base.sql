-- Ya aplicado en el proyecto "constancia" (lersbtifwitqinjnqvkn). Queda como referencia.
create extension if not exists pg_cron;
create extension if not exists pg_net;
create table public.datos(user_id uuid primary key references auth.users on delete cascade, data jsonb not null);
create table public.push(endpoint text primary key check (endpoint like 'https://%'), user_id uuid not null references auth.users on delete cascade, sub jsonb not null, tz text not null, enviado date);
create index push_user_idx on public.push(user_id);
create table public.config_privada(id int primary key default 1 check (id=1), cron_secret text not null default gen_random_uuid()::text, vapid_publica text, vapid_privada text);
insert into public.config_privada default values;
alter table public.datos enable row level security;
alter table public.push enable row level security;
alter table public.config_privada enable row level security;
create policy propio on public.datos for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy propio on public.push for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
revoke all on public.datos, public.push, public.config_privada from anon, authenticated;
grant select,insert,update,delete on public.datos, public.push to authenticated;
grant all on public.datos, public.push, public.config_privada to service_role;
select cron.schedule('avisos','*/5 * * * *',$$select net.http_post(url:='https://lersbtifwitqinjnqvkn.supabase.co/functions/v1/avisos', headers:=jsonb_build_object('x-cron',(select cron_secret from public.config_privada)))$$);
