import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest, NextResponse } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";

const updateSession = vi.fn();
vi.mock("@/lib/supabase/proxy", () => ({ updateSession }));

const { proxy, config } = await import("./proxy");

const visit = (path: string, user: object | null) => {
  updateSession.mockResolvedValue({ response: NextResponse.next(), user });
  return proxy(new NextRequest(`http://app.test${path}`));
};

describe("proxy", () => {
  beforeEach(() => updateSession.mockReset());

  it("answers a signed-out API call with 401 instead of redirecting it to an HTML page", async () => {
    const response = await visit("/api/pretplata", null);
    expect(response.status).toBe(401);
    expect(response.headers.get("location")).toBeNull();
  });

  it("sends a signed-out visitor to sign-in and remembers the page", async () => {
    const response = await visit("/podesavanja", null);
    expect(response.headers.get("location")).toBe("http://app.test/prijava?next=%2Fpodesavanja");
  });

  it("lets a signed-in user through", async () => {
    expect((await visit("/podesavanja", { id: "user-1" })).headers.get("location")).toBeNull();
  });

  it.each(["/prijava", "/proizvodi", "/api/katalog?q=mleko", "/api/katalog/proizvod/p1"])(
    "lets a guest open %s",
    async (path) => {
      const response = await visit(path, null);
      expect(response.status).toBe(200);
      expect(response.headers.get("location")).toBeNull();
    }
  );

  it("keeps pages under /proizvodi private, since only the catalog itself is public", async () => {
    expect((await visit("/proizvodi/nesto", null)).headers.get("location")).toContain("/prijava");
  });
});

describe("proxy matcher", () => {
  const runsOn = (path: string) => unstable_doesMiddlewareMatch({ config, url: `http://app.test${path}` });

  it.each(["/proizvodi", "/api/pretplata"])("guards %s", (path) => {
    expect(runsOn(path)).toBe(true);
  });

  // Crawlers, link previews and home-screen shortcuts fetch these without a session; a redirect to sign-in breaks them.
  it.each(["/opengraph-image", "/manifest.webmanifest", "/icon-512.png", "/robots.txt", "/sitemap.xml"])("lets %s through without a session", (path) => {
    expect(runsOn(path)).toBe(false);
  });
});
