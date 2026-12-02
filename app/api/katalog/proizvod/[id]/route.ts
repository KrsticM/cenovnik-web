import { NextResponse } from "next/server";
import { fetchProduct, fetchProductOffers } from "@/lib/services/products";
import { GUEST_STORE_IDS } from "@/lib/guestStores";
import { createServiceClient } from "@/lib/supabase/service";
import { isUuid } from "@/lib/uuid";
import { cached, failed } from "../../respond";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: "Proizvod nije pronađen." }, { status: 404 });
  try {
    const db = createServiceClient();
    const [product, priced] = await Promise.all([fetchProduct(id, db), fetchProductOffers([id], [...GUEST_STORE_IDS], db)]);
    if (!product) return NextResponse.json({ error: "Proizvod nije pronađen." }, { status: 404 });
    return cached({ product, offers: priced.offers[id] ?? [] });
  } catch (err) {
    return failed("product", err);
  }
}
