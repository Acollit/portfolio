import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

// Обязательно для статического экспорта: sitemap.xml генерируется при сборке
export const dynamic = "force-static";

// Генерируется при сборке в out/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const casePages: MetadataRoute.Sitemap = projects
    .filter((project) => project.status === "ready" && project.caseStudy)
    .map((project) => ({
      url: `${siteUrl}/projects/${project.slug}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...casePages,
  ];
}
