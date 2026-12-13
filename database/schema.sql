begin;

create table public.category (
  id integer generated always as identity primary key,
  name text not null unique,
  image text not null,
  created_at timestamptz not null default now(),
  constraint category_https_image check (image ~ '^https://[^[:space:]]+$')
);

create table public.products (
  id integer generated always as identity primary key,
  category_id integer not null references public.category (id) on delete restrict,
  name text not null,
  image text not null,
  quantity text not null,
  price numeric(10, 2) not null,
  constraint products_category_name_key unique (category_id, name),
  constraint products_https_image check (image ~ '^https://[^[:space:]]+$'),
  constraint products_nonnegative_price check (price >= 0 and price <> 'NaN'::numeric)
);

alter table public.category enable row level security;
alter table public.products enable row level security;

-- Some projects automatically grant access when a table is created.
revoke all privileges on table public.category, public.products from public, anon, authenticated;

commit;
