import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import { DotMatrix } from "@/components/fx/DotMatrix";
import { ScrollReveal } from "@/components/fx/ScrollReveal";
import { TileTransition } from "@/components/fx/TileTransition";
import { YandexMetrika } from "@/components/analytics/YandexMetrika";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteJsonLd } from "@/lib/seo";

// Шрифты с поддержкой кириллицы: Manrope — основной, JetBrains Mono — метки, Playfair Display — акцентный курсив
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["cyrillic", "latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = `${profile.name} — ${profile.role} · ${profile.specialization}`;

/*
 * Inline-скрипт в <head>: выполняется до первой отрисовки и решает, что показать,
 * чтобы не было вспышки контента (см. гайд Next.js «How to prevent flash before hydration»):
 *  - data-intro="pending" — первый визит за сессию, играет интро с точечной матрицей;
 *  - data-motion="reduced" — у пользователя отключено движение, ничего не прячем.
 * Страховочный таймер снимает pending, даже если JS гидратации не загрузился.
 * Tile-переход между страницами работает на клиентском роутере и в скрипте не нуждается.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");var rm=false;try{rm=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}if(rm)d.dataset.motion="reduced";if(!rm){var seen=false;try{seen=!!sessionStorage.getItem("intro-seen")}catch(e){}if(!seen){d.dataset.intro="pending";setTimeout(function(){if(d.dataset.intro!=="pending")return;d.dataset.intro="done";try{sessionStorage.setItem("intro-seen","1")}catch(e){}},7000)}}})();`;

/*
 * Коды подтверждения владения сайтом в Яндекс.Вебмастере и Google Search Console
 * (мета-теги verification). Задаются переменными окружения при сборке; пустые — не выводятся.
 */
const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim();
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION?.trim();
const verification: Metadata["verification"] =
  yandexVerification || googleVerification
    ? {
        ...(yandexVerification ? { yandex: yandexVerification } : {}),
        ...(googleVerification ? { google: googleVerification } : {}),
      }
    : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description: profile.metaDescription,
  applicationName: `${profile.name} — портфолио`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  keywords: [
    "Frontend-разработчик",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "GSAP",
    "WordPress",
    "WooCommerce",
    "SCSS",
    "Tailwind CSS",
    "SPA",
    "SSR",
    "вёрстка",
    "веб-разработка",
    "Самара",
    "портфолио",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: `${profile.name} — портфолио`,
    title,
    description: profile.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(verification ? { verification } : {}),
};

export const viewport: Viewport = {
  themeColor: "#090a0c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${manrope.variable} ${jetbrainsMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {/* Микроразметка schema.org: WebSite + Person на всех страницах */}
        <JsonLd data={siteJsonLd} />
      </head>
      <body className="flex min-h-full flex-col font-sans text-ink">
        {/* Фон из точек (canvas, z-0) + прелоадер интро (z-60) */}
        <DotMatrix />
        {/* Контент лежит выше canvas; при data-intro="pending" скрыт до конца интро.
            TileTransition оборачивает контент, чтобы TileLink мог запускать плитки, и рисует оверлей (z-80) */}
        <TileTransition>
          <div className="site-content relative z-10 flex flex-1 flex-col">{children}</div>
        </TileTransition>
        <ScrollReveal />
        {/* Яндекс.Метрика: счётчик 109289670, грузится после гидратации */}
        <YandexMetrika />
      </body>
    </html>
  );
}
