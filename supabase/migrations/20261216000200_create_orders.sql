create table public.orders (
    id bigint generated always as identity primary key,
    user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
    customer_name text not null,
    email text not null,
    phone text not null,
    address text not null,
    total numeric(10, 2) not null check (total >= 0),
    status text not null default 'pending',
    created_at timestamptz not null default now()
);

create table public.order_items (
    id bigint generated always as identity primary key,
    order_id bigint not null references public.orders(id) on delete cascade,
    product_id bigint not null references public.products(id),
    quantity integer not null check (quantity > 0),
    unit_price numeric(10, 2) not null check (unit_price >= 0)
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Users can create their own orders"
    on public.orders for insert
    to authenticated
    with check (user_id = auth.uid());

create policy "Users can read their own orders"
    on public.orders for select
    to authenticated
    using (user_id = auth.uid());

create policy "Users can create items for their own orders"
    on public.order_items for insert
    to authenticated
    with check (
        exists (
            select 1
            from public.orders
            where orders.id = order_items.order_id
              and orders.user_id = auth.uid()
        )
    );

create policy "Users can read items from their own orders"
    on public.order_items for select
    to authenticated
    using (
        exists (
            select 1
            from public.orders
            where orders.id = order_items.order_id
              and orders.user_id = auth.uid()
        )
    );