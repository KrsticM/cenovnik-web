import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const rpc = vi.fn();
vi.mock("next/cache", () => ({ unstable_cache: (run: unknown) => run }));
vi.mock("@/lib/supabase/service", () => ({ createServiceClient: () => ({ rpc }) }));

const { loadGuestFirstPage } = await import("@/lib/guestFirstPage");

const milk = {
  id: "p1",
  product_name: "Mleko 1l",
  has_image: true,
  barcodes: ["860"],
  min_price: 129.99,
  regular_price: 149.99,
  is_deal: true,
  sort_num: 1,
  sort_text: "",
};

const database = (answers: Record<string, unknown>) => rpc.mockImplementation((name: string) => answers[name]);

describe("loadGuestFirstPage", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    rpc.mockReset();
  });

  it("keeps the products when only the count fails", async () => {
    database({
      browse_products: Promise.resolve({ data: [milk], error: null }),
      browse_products_count: Promise.resolve({ data: null, error: { code: "57014", message: "timeout" } }),
    });

    const page = await loadGuestFirstPage();

    expect(page?.items.map((item) => item.price)).toEqual([129.99]);
    expect(page?.count).toBeNull();
  });

  it("leaves loading to the browser when the database fails", async () => {
    database({ browse_products: Promise.resolve({ data: null, error: { code: "57014", message: "timeout" } }) });

    expect(await loadGuestFirstPage()).toBeNull();
  });

  it("stops waiting for a slow database, so the page still opens", async () => {
    vi.useFakeTimers();
    database({ browse_products: new Promise(() => {}) });

    const page = loadGuestFirstPage();
    await vi.advanceTimersByTimeAsync(3000);

    expect(await page).toBeNull();
  });
});
