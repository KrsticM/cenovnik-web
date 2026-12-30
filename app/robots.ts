import type { MetadataRoute } from "next";

// /api/katalog stays open: crawlers that run the page need it to load more products.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/auth/", "/api/pretplata", "/api/lista"] },
    sitemap: "https://web.ecenovnik.app/sitemap.xml",
  };
}
