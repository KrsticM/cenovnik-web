-- Guest catalog (Trello #161): the web server reads the catalog for visitors who aren't signed in.
-- Run once in the Supabase SQL editor. Safe to re-run. Grants only: no tables, rows or indexes.
--
-- Guests never call these with the public anon key. Server routes under /api/katalog use the
-- service role and always pass the fixed guest store set (lib/guestStores.ts).

grant usage on schema private to service_role;

grant execute on function public.browse_products(text, text[], numeric, numeric, boolean, text, text, integer, numeric, text, uuid) to service_role;
grant execute on function public.browse_products_count(text, text[], numeric, numeric, boolean) to service_role;
grant execute on function private.browse_products_matches(text, text[], numeric, numeric, boolean) to service_role;
grant execute on function private.product_price_in_scope(uuid, text[]) to service_role;
grant execute on function private.browse_products_candidates(text) to service_role;

grant select on public.product_price_summary to service_role;
grant select on public.product_browse_order to service_role;
grant select on public.products, public.barcodes, public.current_prices, public.stores, public.retailers to service_role;
