create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  parent_id uuid references public.categories(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  description text not null,
  brand text,
  category_id uuid references public.categories(id) on delete set null,
  category text not null,
  category_group text not null,
  subcategory text,
  item_type text not null,
  price numeric(12,2) not null check (price >= 0),
  currency char(3) not null default 'INR',
  image_url text not null,
  merchant text not null,
  product_url text,
  affiliate_url text,
  external_product_id text,
  is_real boolean not null default false,
  is_active boolean not null default true,
  image_verified boolean not null default false,
  popularity_score integer not null default 0,
  trend_score integer not null default 0,
  price_tier text,
  tags jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  added_at integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_active_category_rank_idx on public.products (is_active, category, trend_score desc, popularity_score desc);
create index if not exists products_merchant_external_id_idx on public.products (merchant, external_product_id);

alter table public.categories enable row level security;
alter table public.products enable row level security;
create policy "public can read categories" on public.categories for select using (true);
create policy "public can read active products" on public.products for select using (is_active = true);
