create or replace function public.create_order(
    p_customer_name text,
    p_email text,
    p_phone text,
    p_address text,
    p_items jsonb
)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_user_id uuid := auth.uid();
    v_item jsonb;
    v_product public.products%rowtype;
    v_product_id bigint;
    v_quantity integer;
    v_total numeric(10, 2) := 0;
    v_order_id bigint;
begin
    if v_user_id is null then
        raise exception 'You must be signed in to place an order.';
    end if;

    if nullif(btrim(coalesce(p_customer_name, '')), '') is null
       or nullif(btrim(coalesce(p_email, '')), '') is null
       or nullif(btrim(coalesce(p_phone, '')), '') is null
       or nullif(btrim(coalesce(p_address, '')), '') is null then
        raise exception 'Complete delivery details are required.';
    end if;

    if p_items is null or jsonb_typeof(p_items) is distinct from 'array' then
        raise exception 'Your cart is empty or invalid.';
    end if;
    if jsonb_array_length(p_items) = 0 then
        raise exception 'Your cart is empty.';
    end if;

    for v_item in select value from jsonb_array_elements(p_items)
    loop
        if coalesce(v_item ->> 'product_id', '') !~ '^[0-9]+$'
           or coalesce(v_item ->> 'quantity', '') !~ '^[0-9]+$' then
            raise exception 'The cart contains an invalid product or quantity.';
        end if;
        if (v_item ->> 'quantity')::integer < 1 then
            raise exception 'Product quantities must be at least one.';
        end if;
    end loop;

    if exists (
        select 1
        from jsonb_array_elements(p_items) as entry(value)
        group by (entry.value ->> 'product_id')::bigint
        having count(*) > 1
    ) then
        raise exception 'The cart contains duplicate products.';
    end if;

    -- Lock in product-id order to serialize inventory checks and avoid stale prices.
    for v_item in
        select entry.value
        from jsonb_array_elements(p_items) as entry(value)
        order by (entry.value ->> 'product_id')::bigint
    loop
        v_product_id := (v_item ->> 'product_id')::bigint;
        v_quantity := (v_item ->> 'quantity')::integer;

        select product.* into v_product
        from public.products as product
        where product.id = v_product_id
        for update;

        if not found then
            raise exception 'A product in your cart is no longer available.';
        end if;
        if v_product.stock < v_quantity then
            raise exception 'Not enough stock is available for %.', v_product.name;
        end if;

        v_total := v_total + (v_product.price * v_quantity);
    end loop;

    insert into public.orders (
        user_id, customer_name, email, phone, address, total
    ) values (
        v_user_id, btrim(p_customer_name), btrim(p_email), btrim(p_phone), btrim(p_address), v_total
    ) returning id into v_order_id;

    for v_item in select value from jsonb_array_elements(p_items)
    loop
        v_product_id := (v_item ->> 'product_id')::bigint;
        v_quantity := (v_item ->> 'quantity')::integer;

        update public.products
        set stock = stock - v_quantity
        where id = v_product_id and stock >= v_quantity;

        if not found then
            raise exception 'Product stock changed while placing your order. Please try again.';
        end if;

        insert into public.order_items (order_id, product_id, quantity, unit_price)
        select v_order_id, product.id, v_quantity, product.price
        from public.products as product
        where product.id = v_product_id;
    end loop;

    return v_order_id;
end;
$$;

revoke all on function public.create_order(text, text, text, text, jsonb) from public, anon;
grant execute on function public.create_order(text, text, text, text, jsonb) to authenticated;
notify pgrst, 'reload schema';
