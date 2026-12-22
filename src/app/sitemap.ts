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

  const sectionPages: MetadataRoute.Sitemap = [
    { path: "/projects/", priority: 0.9 },
    { path: "/experience/", priority: 0.8 },
    { path: "/about/", priority: 0.7 },
    { path: "/contacts/", priority: 0.7 },
  ].map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...sectionPages,
    ...casePages,
  ];
}
