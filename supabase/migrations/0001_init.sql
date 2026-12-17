-- Ahati catalogue, enquiries, staff roles, and the publish audit.
-- Apply in the Supabase SQL editor, or with the Supabase CLI: supabase db push

create extension if not exists pgcrypto;

create type public.staff_role as enum ('editor', 'admin');
create type public.publish_state as enum ('draft', 'published');
create type public.availability as enum ('available', 'sold');
create type public.enquiry_kind as enum ('work', 'contact', 'commission');

create table public.staff_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.staff_role not null default 'editor',
  display_name text not null,
  created_at timestamptz not null default now()
);

create table public.staff_invites (
  email text primary key,
  role public.staff_role not null,
  invited_by uuid references public.staff_profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint staff_invites_email_shape check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.artists (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  mediums text,
  city text,
  bio text,
  portrait_path text,
  featured boolean not null default false,
  accepts_commissions boolean not null default false,
  publish_state public.publish_state not null default 'draft',
  published_at timestamptz,
  published_by uuid references public.staff_profiles (id) on delete set null,
  created_by uuid references public.staff_profiles (id) on delete set null,
  updated_by uuid references public.staff_profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.works (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  artist_id uuid references public.artists (id) on delete restrict,
  category_id uuid not null references public.categories (id) on delete restrict,
  title text not null,
  medium text,
  year integer,
  dimensions text,
  description text,
  price_minor bigint not null check (price_minor >= 0),
  currency char(3) not null default 'ETB' check (currency = 'ETB'),
  availability public.availability not null default 'available',
  featured boolean not null default false,
  image_path text,
  image_alt text,
  secondary_image_path text,
  publish_state public.publish_state not null default 'draft',
  published_at timestamptz,
  published_by uuid references public.staff_profiles (id) on delete set null,
  created_by uuid references public.staff_profiles (id) on delete set null,
  updated_by uuid references public.staff_profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index works_published_idx on public.works (publish_state, published_at desc);
create index works_category_idx on public.works (category_id);
create index works_artist_idx on public.works (artist_id);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  kind public.enquiry_kind not null,
  work_id uuid references public.works (id) on delete set null,
  artist_id uuid references public.artists (id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  marketing_opt_in boolean not null default false,
  created_at timestamptz not null default now(),
  constraint enquiries_name_length check (char_length(name) between 2 and 120),
  constraint enquiries_message_length check (char_length(message) between 10 and 4000),
  constraint enquiries_email_shape check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  constraint enquiries_work_required check (kind <> 'work' or work_id is not null)
);

create index enquiries_created_idx on public.enquiries (created_at desc);
create index enquiries_email_idx on public.enquiries (lower(email), created_at desc);

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.staff_profiles (id) on delete set null,
  action text not null,
  entity text not null,
  entity_id uuid not null,
  before jsonb,
  after jsonb,
  created_at timestamptz not null default now()
);

create index audit_log_created_idx on public.audit_log (created_at desc);

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.staff_profiles where id = auth.uid()
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.staff_profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.enquiry_allowed(target_email text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select (
    select count(*)
    from public.enquiries
    where lower(email) = lower(target_email)
      and created_at > now() - interval '1 hour'
  ) < 8;
$$;

revoke all on function public.is_staff() from public;
revoke all on function public.is_admin() from public;
revoke all on function public.enquiry_allowed(text) from public;
grant execute on function public.is_staff() to anon, authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.enquiry_allowed(text) to anon, authenticated;

create or replace function public.enforce_publish()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    new.created_by := auth.uid();
  end if;

  new.updated_by := auth.uid();
  new.updated_at := now();

  if not public.is_admin() then
    if tg_op = 'INSERT' and new.publish_state = 'published' then
      raise exception 'Only an admin can publish';
    end if;
    if tg_op = 'UPDATE' and new.publish_state is distinct from old.publish_state then
      raise exception 'Only an admin can publish or unpublish';
    end if;
  end if;

  if new.publish_state = 'published'
     and (tg_op = 'INSERT' or old.publish_state is distinct from 'published') then
    new.published_at := now();
    new.published_by := auth.uid();
  elsif new.publish_state is distinct from 'published' then
    new.published_at := null;
    new.published_by := null;
  end if;

  return new;
end;
$$;

create trigger artists_enforce_publish
  before insert or update on public.artists
  for each row execute function public.enforce_publish();

create trigger works_enforce_publish
  before insert or update on public.works
  for each row execute function public.enforce_publish();

create or replace function public.audit_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  next_action text;
  row_id uuid;
  old_row jsonb;
  new_row jsonb;
begin
  if tg_op = 'DELETE' then
    next_action := 'delete';
    row_id := old.id;
    old_row := to_jsonb(old);
  elsif tg_op = 'INSERT' then
    next_action := 'create';
    row_id := new.id;
    new_row := to_jsonb(new);
  else
    next_action := 'update';
    row_id := new.id;
    old_row := to_jsonb(old);
    new_row := to_jsonb(new);

    if tg_table_name in ('works', 'artists') then
      if old.publish_state is distinct from new.publish_state then
        next_action := case
          when new.publish_state = 'published' then 'publish'
          else 'unpublish'
        end;
      end if;
    end if;
    if tg_table_name = 'works' then
      if old.availability is distinct from new.availability then
        next_action := 'set_availability';
      end if;
    end if;
    if tg_table_name = 'staff_profiles' then
      if old.role is distinct from new.role then
        next_action := 'set_role';
      end if;
    end if;
  end if;

  insert into public.audit_log (actor_id, action, entity, entity_id, before, after)
  values (auth.uid(), next_action, tg_table_name, row_id, old_row, new_row);

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create trigger artists_audit
  after insert or update or delete on public.artists
  for each row execute function public.audit_change();

create trigger works_audit
  after insert or update or delete on public.works
  for each row execute function public.audit_change();

create trigger categories_audit
  after insert or update or delete on public.categories
  for each row execute function public.audit_change();

create trigger staff_profiles_audit
  after insert or update or delete on public.staff_profiles
  for each row execute function public.audit_change();

alter table public.staff_profiles enable row level security;
alter table public.staff_invites enable row level security;
alter table public.categories enable row level security;
alter table public.artists enable row level security;
alter table public.works enable row level security;
alter table public.enquiries enable row level security;
alter table public.audit_log enable row level security;

create policy staff_profiles_select on public.staff_profiles
  for select to authenticated
  using (public.is_staff());

create policy staff_profiles_update on public.staff_profiles
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy staff_profiles_delete on public.staff_profiles
  for delete to authenticated
  using (public.is_admin() and id <> auth.uid());

create policy staff_invites_staff on public.staff_invites
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy categories_read on public.categories
  for select to anon, authenticated
  using (true);

create policy categories_write on public.categories
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy artists_read on public.artists
  for select to anon, authenticated
  using (publish_state = 'published' or public.is_staff());

create policy artists_insert on public.artists
  for insert to authenticated
  with check (public.is_staff());

create policy artists_update on public.artists
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy artists_delete on public.artists
  for delete to authenticated
  using (public.is_admin());

create policy works_read on public.works
  for select to anon, authenticated
  using (publish_state = 'published' or public.is_staff());

create policy works_insert on public.works
  for insert to authenticated
  with check (public.is_staff());

create policy works_update on public.works
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy works_delete on public.works
  for delete to authenticated
  using (public.is_admin());

create policy enquiries_insert on public.enquiries
  for insert to anon, authenticated
  with check (
    public.enquiry_allowed(email)
    and (
      work_id is null
      or exists (
        select 1 from public.works
        where works.id = work_id and works.publish_state = 'published'
      )
    )
  );

create policy enquiries_read on public.enquiries
  for select to authenticated
  using (public.is_staff());

create policy audit_read on public.audit_log
  for select to authenticated
  using (public.is_staff());

insert into storage.buckets (id, name, public)
values ('catalogue', 'catalogue', true)
on conflict (id) do nothing;

create policy catalogue_public_read on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'catalogue');

create policy catalogue_staff_write on storage.objects
  for insert to authenticated
  with check (bucket_id = 'catalogue' and public.is_staff());

create policy catalogue_staff_update on storage.objects
  for update to authenticated
  using (bucket_id = 'catalogue' and public.is_staff())
  with check (bucket_id = 'catalogue' and public.is_staff());

insert into public.categories (slug, name, sort_order) values
  ('paintings', 'Paintings', 1),
  ('paper', 'Works on Paper', 2),
  ('photography', 'Photography', 3),
  ('sculpture', 'Sculpture', 4),
  ('prints', 'Prints', 5);
