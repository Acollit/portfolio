import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Обязательно для статического экспорта: robots.txt генерируется при сборке
export const dynamic = "force-static";

// Генерируется при сборке в out/robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
