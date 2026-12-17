-- ════════════════════════════════════════════════════════════════
-- Parallel Sound Marketplace – Esquema Supabase (Postgres)
-- Ejecutar en: Supabase → SQL Editor → New query → Run
-- Preparado para multi-vendedor (tabla vendors + vendor_id en productos).
-- ════════════════════════════════════════════════════════════════

-- ── Tipos ──────────────────────────────────────────────────────
create type business_line as enum ('equipos', 'sonidos', 'alquiler', 'servicios');
create type order_status  as enum ('pending', 'paid', 'failed', 'cancelled', 'shipped', 'completed');
create type user_role     as enum ('customer', 'vendor', 'admin');

-- ── Perfiles (extiende auth.users) ─────────────────────────────
create table profiles (
  id         uuid primary key references auth.users on delete cascade,
  full_name  text,
  phone      text,
  role       user_role not null default 'customer',
  created_at timestamptz not null default now()
);

-- Crear perfil automáticamente al registrarse
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end; $$;

create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- ── Vendedores ─────────────────────────────────────────────────
create table vendors (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  name            text not null,
  owner_id        uuid references profiles(id),
  commission_rate numeric(5,4) not null default 0,   -- 0.15 = 15 %
  active          boolean not null default true,
  created_at      timestamptz not null default now()
);

-- ── Productos ──────────────────────────────────────────────────
create table products (
  id          uuid primary key default gen_random_uuid(),
  vendor_id   uuid not null references vendors(id),
  slug        text unique not null,
  line        business_line not null,
  name        text not null,
  brand       text,
  category    text not null,
  price       integer not null check (price >= 0),      -- COP enteros (alquiler = por día)
  summary     text,
  description text,
  image_url   text,
  preview_url text,                                      -- sonidos: preview público
  file_key    text,                                      -- sonidos: clave PRIVADA en R2
  specs       jsonb not null default '{}',
  tags        text[] not null default '{}',
  stock       integer check (stock is null or stock >= 0),
  featured    boolean not null default false,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index products_line_idx on products (line) where published;

-- ── Pedidos ────────────────────────────────────────────────────
create table orders (
  id             uuid primary key default gen_random_uuid(),
  reference      text unique not null,                  -- referencia enviada a Wompi
  user_id        uuid references profiles(id),
  email          text not null,
  status         order_status not null default 'pending',
  total          integer not null,
  wompi_tx_id    text,
  shipping       jsonb,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  product_id  uuid not null references products(id),
  vendor_id   uuid not null references vendors(id),
  quantity    integer not null check (quantity > 0),
  unit_price  integer not null,                         -- precio congelado al comprar
  start_date  date,                                     -- alquiler
  end_date    date,                                     -- alquiler
  subtotal    integer not null
);

-- ── Descargas (sonidos digitales) ──────────────────────────────
create table downloads (
  id            uuid primary key default gen_random_uuid(),
  order_item_id uuid not null references order_items(id) on delete cascade,
  token         text unique not null default encode(gen_random_bytes(24), 'hex'),
  max_downloads integer not null default 5,
  downloads     integer not null default 0,
  expires_at    timestamptz not null default now() + interval '30 days'
);

-- ── Leads (contacto y cotizaciones) ────────────────────────────
create table leads (
  id         uuid primary key default gen_random_uuid(),
  type       text not null check (type in ('contacto', 'cotizacion')),
  subject    text,
  name       text,
  email      text not null,
  phone      text,
  message    text not null,
  status     text not null default 'nuevo',
  created_at timestamptz not null default now()
);

-- ════════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- Pedidos, descargas y leads se escriben SOLO desde el servidor
-- con la service_role key (que ignora RLS). Nunca exponerla al navegador.
-- ════════════════════════════════════════════════════════════════
alter table profiles    enable row level security;
alter table vendors     enable row level security;
alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;
alter table downloads   enable row level security;
alter table leads       enable row level security;

-- Perfiles: cada quien ve/edita el suyo (sin poder cambiarse el rol)
create policy "perfil propio - leer"   on profiles for select using (id = auth.uid() or is_admin());
create policy "perfil propio - editar" on profiles for update using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from profiles where id = auth.uid()));

-- Vendedores y productos: lectura pública
create policy "vendors públicos"    on vendors  for select using (active);
create policy "productos públicos"  on products for select using (published);

-- Vendedor gestiona SOLO sus productos; admin gestiona todo
create policy "vendedor gestiona sus productos" on products for all
  using (is_admin() or vendor_id in (select id from vendors where owner_id = auth.uid()))
  with check (is_admin() or vendor_id in (select id from vendors where owner_id = auth.uid()));

-- Pedidos: el comprador ve los suyos; admin todos
create policy "mis pedidos" on orders for select using (user_id = auth.uid() or is_admin());
create policy "mis items"   on order_items for select using (
  is_admin()
  or order_id in (select id from orders where user_id = auth.uid())
  or vendor_id in (select id from vendors where owner_id = auth.uid())
);

-- Leads: solo admin lee
create policy "admin lee leads" on leads for select using (is_admin());

-- ── Datos iniciales ────────────────────────────────────────────
insert into vendors (slug, name, commission_rate) values ('parallel-sound', 'Parallel Sound', 0);
