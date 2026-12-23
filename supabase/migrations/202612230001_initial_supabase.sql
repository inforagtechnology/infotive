create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  email text primary key
);

alter table public.admin_users
  add column if not exists user_id uuid;

update public.admin_users a
set user_id = u.id
from auth.users u
where lower(a.email) = lower(u.email);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text not null default '',
  content text not null,
  image text not null default '',
  category text not null default 'Development',
  tags text[] not null default '{}',
  author text not null default 'Infotive Team',
  read_time integer not null default 1,
  status text not null default 'published' check (status in ('published', 'draft')),
  featured boolean not null default false,
  views integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  budget text not null default 'Not Selected',
  message text not null default '',
  source text not null default '/',
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  referrer text not null default 'Direct',
  device text not null default 'desktop',
  browser text not null default 'Other',
  os text not null default 'Other',
  session_id text not null default '',
  visitor_id text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.web_vitals (
  id uuid primary key default gen_random_uuid(),
  path text not null default '/',
  lcp double precision,
  fcp double precision,
  cls double precision,
  ttfb double precision,
  dom_load double precision,
  load_time double precision,
  device text not null default 'desktop',
  created_at timestamptz not null default now()
);

insert into public.admin_users (email)
values ('admininfotive@gmail.com')
on conflict (email) do nothing;

grant usage on schema public to anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete, select on public.posts to authenticated;
grant insert, update, delete, select on public.inquiries to authenticated;
grant insert on public.inquiries to anon;
grant insert on public.page_views to anon, authenticated;
grant select on public.page_views to authenticated;
grant insert on public.web_vitals to anon, authenticated;
grant select on public.web_vitals to authenticated;
grant select on public.admin_users to authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where (user_id is not null and user_id = auth.uid())
       or lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
  );
$$;

alter table public.posts enable row level security;
alter table public.inquiries enable row level security;
alter table public.page_views enable row level security;
alter table public.web_vitals enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "Public reads published posts" on public.posts;
create policy "Public reads published posts" on public.posts
  for select using (status = 'published');

drop policy if exists "Admin reads posts" on public.posts;
create policy "Admin reads posts" on public.posts
  for select to authenticated using (public.is_admin());

drop policy if exists "Admin writes posts" on public.posts;
create policy "Admin writes posts" on public.posts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin inserts posts" on public.posts;
create policy "Admin inserts posts" on public.posts
  for insert to authenticated
  with check (
    public.is_admin()
    or lower(coalesce(auth.jwt()->>'email', '')) = 'admininfotive@gmail.com'
  );

drop policy if exists "Public submits inquiries" on public.inquiries;
create policy "Public submits inquiries" on public.inquiries
  for insert to anon, authenticated with check (char_length(name) between 1 and 120 and char_length(email) between 1 and 180);

drop policy if exists "Admin manages inquiries" on public.inquiries;
create policy "Admin manages inquiries" on public.inquiries
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public inserts page views" on public.page_views;
create policy "Public inserts page views" on public.page_views
  for insert to anon, authenticated with check (char_length(path) between 1 and 300);

drop policy if exists "Admin reads page views" on public.page_views;
create policy "Admin reads page views" on public.page_views
  for select to authenticated using (public.is_admin());

drop policy if exists "Public inserts web vitals" on public.web_vitals;
create policy "Public inserts web vitals" on public.web_vitals
  for insert to anon, authenticated with check (true);

drop policy if exists "Admin reads web vitals" on public.web_vitals;
create policy "Admin reads web vitals" on public.web_vitals
  for select to authenticated using (public.is_admin());

drop policy if exists "Admin reads admin users" on public.admin_users;
create policy "Admin reads admin users" on public.admin_users
  for select to authenticated using (email = coalesce(auth.jwt()->>'email', ''));

insert into storage.buckets (id, name, public)
values ('post-images', 'post-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public reads post images" on storage.objects;
create policy "Public reads post images" on storage.objects
  for select using (bucket_id = 'post-images');

drop policy if exists "Admin uploads post images" on storage.objects;
create policy "Admin uploads post images" on storage.objects
  for insert to authenticated with check (bucket_id = 'post-images' and public.is_admin());

drop policy if exists "Admin deletes post images" on storage.objects;
create policy "Admin deletes post images" on storage.objects
  for delete to authenticated using (bucket_id = 'post-images' and public.is_admin());

create or replace function public.increment_post_views(p_post_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.posts set views = views + 1 where id = p_post_id;
$$;

grant execute on function public.increment_post_views(uuid) to anon, authenticated;

create or replace function public.get_admin_overview(p_days integer default 30)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_since timestamptz := date_trunc('day', now()) - ((greatest(1, least(p_days, 90)) - 1) || ' days')::interval;
  v_previous timestamptz := v_since - (greatest(1, least(p_days, 90)) || ' days')::interval;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  return jsonb_build_object(
    'kpis', jsonb_build_object(
      'totalPageViews', (select count(*) from public.page_views),
      'periodViews', (select count(*) from public.page_views where created_at >= v_since),
      'prevPeriodViews', (select count(*) from public.page_views where created_at >= v_previous and created_at < v_since),
      'uniqueVisitors', (select count(distinct visitor_id) from public.page_views where created_at >= v_since and visitor_id <> ''),
      'totalSessions', (select count(distinct session_id) from public.page_views where created_at >= v_since and session_id <> ''),
      'publishedPosts', (select count(*) from public.posts where status = 'published'),
      'draftPosts', (select count(*) from public.posts where status = 'draft'),
      'blogViews', (select coalesce(sum(views), 0) from public.posts),
      'totalInquiries', (select count(*) from public.inquiries),
      'newInquiries', (select count(*) from public.inquiries where status = 'new')
    ),
    'timeline', (
      select coalesce(jsonb_agg(row_to_json(x) order by date), '[]'::jsonb)
      from (
        select to_char(created_at, 'YYYY-MM-DD') as date, count(*)::int as views,
          count(distinct nullif(visitor_id, ''))::int as visitors
        from public.page_views
        where created_at >= v_since
        group by to_char(created_at, 'YYYY-MM-DD')
      ) x
    ),
    'topPages', (
      select coalesce(jsonb_agg(row_to_json(x) order by views desc), '[]'::jsonb)
      from (
        select path, count(*)::int as views, count(distinct nullif(visitor_id, ''))::int as visitors
        from public.page_views
        where created_at >= v_since
        group by path
        order by views desc
        limit 8
      ) x
    ),
    'devices', (
      select coalesce(jsonb_agg(row_to_json(x) order by count desc), '[]'::jsonb)
      from (
        select device as name, count(*)::int as count
        from public.page_views
        where created_at >= v_since
        group by device
        order by count desc
      ) x
    ),
    'browsers', (
      select coalesce(jsonb_agg(row_to_json(x) order by count desc), '[]'::jsonb)
      from (
        select browser as name, count(*)::int as count
        from public.page_views
        where created_at >= v_since
        group by browser
        order by count desc
        limit 6
      ) x
    ),
    'referrers', (
      select coalesce(jsonb_agg(row_to_json(x) order by count desc), '[]'::jsonb)
      from (
        select referrer as name, count(*)::int as count
        from public.page_views
        where created_at >= v_since
        group by referrer
        order by count desc
        limit 6
      ) x
    ),
    'vitals', (
      select jsonb_build_object(
        'samples', count(*),
        'lcp', round(avg(lcp)::numeric, 2),
        'fcp', round(avg(fcp)::numeric, 2),
        'cls', round(avg(cls)::numeric, 4),
        'ttfb', round(avg(ttfb)::numeric, 2),
        'domLoad', round(avg(dom_load)::numeric, 2),
        'loadTime', round(avg(load_time)::numeric, 2)
      )
      from public.web_vitals
      where created_at >= v_since
    ),
    'topPosts', (
      select coalesce(jsonb_agg(row_to_json(x) order by views desc), '[]'::jsonb)
      from (
        select id as "_id", title, slug, views
        from public.posts
        where status = 'published'
        order by views desc
        limit 8
      ) x
    ),
    'server', jsonb_build_object(
      'status', 'healthy',
      'nodeVersion', 'Supabase',
      'db', 'connected',
      'avgLatencyMs', 0,
      'memoryMb', 0,
      'heapMb', 0,
      'totalRequests', 0,
      'errorRate', 0,
      'uptimeSec', 0
    )
  );
end;
$$;

grant execute on function public.get_admin_overview(integer) to authenticated;
