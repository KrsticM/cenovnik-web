import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://web.ecenovnik.app/proizvodi", changeFrequency: "daily" }];
}
