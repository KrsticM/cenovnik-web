import { describe, expect, it } from "vitest";
import { GUEST_STORE_IDS } from "@/lib/guestStores";
import { GUEST_MAX_LIMIT, guestBrowseQuery, guestSeed, parseGuestBrowse, parseGuestFilters } from "@/lib/guestCatalog";

const params = (query: string) => new URLSearchParams(query);

describe("parseGuestFilters", () => {
  it("always scopes to the fixed guest stores, whatever the request asks for", () => {
    const filters = parseGuestFilters(params("storeIds=lidl-1&stores=maxi-1&p_store_ids=x"));
    expect(filters.storeIds).toEqual([...GUEST_STORE_IDS]);
  });

  it("trims and caps the search text", () => {
    const filters = parseGuestFilters(params(`q=${encodeURIComponent(`  ${"a".repeat(200)}  `)}`));
    expect(filters.query).toBe("a".repeat(80));
  });

  it("drops an empty search", () => {
    expect(parseGuestFilters(params("q=%20%20")).query).toBeUndefined();
  });

  it.each([
    ["min=-5", null],
    ["min=abc", null],
    ["min=99999999999", 1_000_000],
    ["min=120.5", 120.5],
  ])("reads price %s as %s", (query, expected) => {
    expect(parseGuestFilters(params(query)).priceMin).toBe(expected);
  });
});

describe("parseGuestBrowse", () => {
  it("falls back to relevance for a sort we do not offer", () => {
    expect(parseGuestBrowse(params("sort=store_id;drop")).sort).toBe("relevance");
  });

  it.each([
    ["limit=500", GUEST_MAX_LIMIT],
    ["limit=0", GUEST_MAX_LIMIT],
    ["limit=abc", GUEST_MAX_LIMIT],
    ["limit=12", 12],
  ])("caps page size for %s at %s", (query, expected) => {
    expect(parseGuestBrowse(params(query)).limit).toBe(expected);
  });

  it("reads a complete cursor", () => {
    expect(parseGuestBrowse(params("num=3.5&text=mleko&id=p1")).after).toEqual({ num: 3.5, text: "mleko", id: "p1" });
  });

  it("ignores a cursor without a numeric position", () => {
    expect(parseGuestBrowse(params("num=abc&id=p1")).after).toBeNull();
  });
});

describe("guestBrowseQuery", () => {
  it("builds the same query for searches that differ only in case and spaces, so the CDN shares one answer", () => {
    const options = { sort: "relevance" as const, limit: 24 };
    expect(guestBrowseQuery({ query: "  Mleko ", storeIds: [] }, options)).toBe(guestBrowseQuery({ query: "mleko", storeIds: [] }, options));
  });

  it("round-trips through the route's parser", () => {
    const filters = { query: "sir", storeIds: [], priceMin: 100, priceMax: 500, dealsOnly: true };
    const after = { num: 2, text: "sir", id: "p9" };

    const parsed = parseGuestBrowse(params(guestBrowseQuery(filters, { sort: "price_asc", limit: 12, after })));

    expect(parsed).toEqual({
      filters: { ...filters, storeIds: [...GUEST_STORE_IDS] },
      sort: "price_asc",
      limit: 12,
      after,
    });
  });
});

describe("guestSeed", () => {
  it("stays the same all day and changes the next day", () => {
    const morning = guestSeed(new Date("2026-11-28T00:05:00Z"));
    expect(guestSeed(new Date("2026-11-28T23:55:00Z"))).toBe(morning);
    expect(guestSeed(new Date("2026-11-29T00:05:00Z"))).not.toBe(morning);
  });
});
