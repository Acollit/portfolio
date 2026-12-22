import type { Metadata } from "next";
import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import { siteUrl } from "@/lib/site";

/*
 * Структурированные данные schema.org (JSON-LD) для поисковиков.
 * Факты берутся из profile / projects — ничего не дублируем вручную.
 */

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Темы, в которых профиль компетентен (из стека на сайте и резюме hh.ru) */
const knowsAbout = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "GSAP",
  "HTML5",
  "CSS3",
  "SCSS",
  "Tailwind CSS",
  "WordPress",
  "WooCommerce",
  "REST API",
  "Core Web Vitals",
];

/** Общий граф сайта: WebSite + Person. Подключается в layout на всех страницах */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: `${profile.name} — портфолио`,
      description: profile.metaDescription,
      inLanguage: "ru-RU",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: `${siteUrl}/`,
      jobTitle: profile.role,
      description: profile.metaDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.city,
        addressCountry: "RU",
      },
      knowsAbout,
      sameAs: [profile.github, profile.telegram, profile.resumeUrl].filter(Boolean),
    },
  ],
};

/*
 * Картинки для соцсетей. Файлы лежат в src/app/opengraph-image.png и twitter-image.png
 * (1200×630, генерируются один раз и коммитятся). Вложенные страницы задают openGraph сами,
 * поэтому картинки им нужно передавать явно — иначе они перекрыли бы корневые.
 */
const socialImageAlt = `${profile.name} — ${profile.role} · ${profile.specialization}`;

export const openGraphImages: NonNullable<NonNullable<Metadata["openGraph"]>["images"]> = [
  { url: "/opengraph-image.png", width: 1200, height: 630, alt: socialImageAlt, type: "image/png" },
];

export const twitterImages: NonNullable<NonNullable<Metadata["twitter"]>["images"]> = [
  { url: "/twitter-image.png", width: 1200, height: 630, alt: socialImageAlt, type: "image/png" },
];

/** Общие поля Open Graph и Twitter Card для внутренних страниц */
export function socialMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      locale: "ru_RU",
      siteName: `${profile.name} — портфолио`,
      url: path,
      title,
      description,
      images: openGraphImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: twitterImages,
    },
  };
}

/** Хлебные крошки для вложенных страниц: [{ name, path }] от главной к текущей */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

/** Разметка страницы кейса: проект как CreativeWork + автор и ссылки на демо/код */
export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.tagline,
    url: `${siteUrl}/projects/${project.slug}/`,
    genre: project.kind,
    inLanguage: "ru-RU",
    author: { "@id": personId },
    creator: { "@id": personId },
    isPartOf: { "@id": websiteId },
    keywords: project.stack.join(", "),
    sameAs: [project.links?.demo, project.links?.code].filter(Boolean),
  };
}
