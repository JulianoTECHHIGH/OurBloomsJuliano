-- The browser uses Supabase's anon/authenticated roles. RLS policies filter
-- rows, but those roles also need the SQL-level privilege to read the table.
grant select on table public.products to anon, authenticated;