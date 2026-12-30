import { countProducts } from "@/lib/services/products";
import { parseGuestFilters } from "@/lib/guestCatalog";
import { createServiceClient } from "@/lib/supabase/service";
import { cached, failed } from "../respond";

export async function GET(request: Request) {
  const filters = parseGuestFilters(new URL(request.url).searchParams);
  try {
    return cached({ count: await countProducts(filters, undefined, createServiceClient()) });
  } catch (err) {
    return failed("count", err);
  }
}
