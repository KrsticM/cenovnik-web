import { fetchStoresByIds } from "@/lib/services/stores";
import { GUEST_STORE_IDS } from "@/lib/guestStores";
import { createServiceClient } from "@/lib/supabase/service";
import { cached, failed } from "../respond";

export async function GET() {
  try {
    const stores = await fetchStoresByIds([...GUEST_STORE_IDS], createServiceClient());
    const list = [...stores.values()]
      .map(({ retailerName, address }) => ({ retailer: retailerName, address }))
      .sort((a, b) => a.retailer.localeCompare(b.retailer, "sr"));
    return cached({ stores: list });
  } catch (err) {
    return failed("stores", err);
  }
}
