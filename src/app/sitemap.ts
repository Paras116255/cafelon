import type { MetadataRoute } from "next";
import { nav, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...nav.map((n) => n.href), "/subscription"];
  return pages.map((href) => ({ url: new URL(href, site.url).toString() }));
}

export const dynamic = "force-static";
