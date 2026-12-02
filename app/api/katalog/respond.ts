import { NextResponse } from "next/server";
import { GUEST_CACHE_CONTROL } from "@/lib/guestCatalog";

export function cached(body: unknown) {
  return NextResponse.json(body, { headers: { "Cache-Control": GUEST_CACHE_CONTROL } });
}

// Errors are never cached, so one database blip doesn't stick for an hour.
export function failed(context: string, err: unknown) {
  const { code, message } = (err ?? {}) as { code?: string; message?: string };
  console.error(`[katalog] ${context} failed`, code ?? "", message ?? err);
  return NextResponse.json({ error: "Proizvodi trenutno nisu dostupni." }, { status: 502, headers: { "Cache-Control": "no-store" } });
}
