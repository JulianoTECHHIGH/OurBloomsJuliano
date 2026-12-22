alter table public.orders enable row level security;
alter table public.order_items enable row level security;

revoke all on table public.orders, public.order_items from anon;
grant select on table public.orders, public.order_items to authenticated;

drop policy if exists "Users can read their own orders" on public.orders;
create policy "Users can read their own orders"
    on public.orders for select
    to authenticated
    using (user_id = (select auth.uid()));

drop policy if exists "Users can read items from their own orders" on public.order_items;
create policy "Users can read items from their own orders"
    on public.order_items for select
    to authenticated
    using (
        exists (
            select 1
            from public.orders
            where orders.id = order_items.order_id
              and orders.user_id = (select auth.uid())
        )
    );

notify pgrst, 'reload schema';
