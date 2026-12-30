import { browseProducts } from "@/lib/services/products";
import { guestSeed, parseGuestBrowse } from "@/lib/guestCatalog";
import { createServiceClient } from "@/lib/supabase/service";
import { cached, failed } from "./respond";

export async function GET(request: Request) {
  const { filters, sort, limit, after } = parseGuestBrowse(new URL(request.url).searchParams);
  try {
    const page = await browseProducts(filters, { sort, seed: guestSeed(), limit, after }, createServiceClient());
    return cached(page);
  } catch (err) {
    return failed("browse", err);
  }
}
