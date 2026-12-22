// Проекты портфолио. Карточки на главной и страницы кейсов /projects/[slug]/ строятся из этого файла.
// Статус "ready" + заполненный caseStudy = у проекта появляется страница-кейс.

export type ProjectStatus = "ready" | "in-progress" | "planned";

export interface ProjectLinks {
  demo?: string;
  code?: string;
}

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  result?: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  /** Короткая пометка типа и технологии: «SPA · React», «SSR · Next.js» */
  kind: string;
  status: ProjectStatus;
  tagline: string;
  stack: string[];
  links?: ProjectLinks;
  caseStudy?: ProjectCaseStudy;
}

export const statusLabels: Record<ProjectStatus, string> = {
  ready: "Готов",
  "in-progress": "В работе",
  planned: "В плане",
};

export const statusStyles: Record<ProjectStatus, string> = {
  ready: "border-accent/30 bg-accent/10 text-accent",
  "in-progress": "border-amber-300/30 bg-amber-300/10 text-amber-200",
  planned: "border-line bg-surface-2 text-dim",
};

export const projects: Project[] = [
  {
    slug: "portfolio",
    index: "01",
    title: "Сайт-портфолио",
    kind: "SSG · Next.js",
    status: "ready",
    tagline:
      "Статический сайт на Next.js App Router: страницы кейсов, SEO-метаданные, экспорт в статику и анимации в духе Dot Matrix. Тот сайт, который вы сейчас открыли.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    links: { demo: "https://acollit.ru/", code: "https://github.com/Acollit/portfolio" },
    caseStudy: {
      problem:
        "Нужна витрина работ, которая сама показывает уровень: быстрая загрузка, чистые метаданные, аккуратный код и структура, которую легко поддерживать и дополнять новыми кейсами.",
      solution:
        "Next.js 16 с App Router и экспортом в статику. Контент лежит в типизированных файлах src/data, разделы вынесены на отдельные страницы (/projects/, /experience/, /about/, /contacts/) с краткими версиями на главной, страницы кейсов собираются через generateStaticParams, SEO настраивается через Metadata API, sitemap и robots. Почти всё — серверные компоненты; клиентский JavaScript — только у анимационного слоя (canvas-фон, интро, tile-переход), навигации без перезагрузки и мобильного меню.",
      result:
        "Страницы отдаются готовым HTML, JavaScript минимален. Каждый пуш в main собирается и публикуется на GitHub Pages через Actions и открывается на домене acollit.ru.",
      highlights: [
        "SSG: output «export» — статическая сборка в out/ и деплой на GitHub Pages через Actions",
        "Кастомный домен acollit.ru: CNAME в public/, canonical, Open Graph и sitemap на прод-адрес",
        "Отдельные страницы разделов и маршрут /projects/[slug] через generateStaticParams и generateMetadata",
        "Клиентские переходы без перезагрузки: next/link с prefetch={false}, router.push и tile-анимация",
        "Metadata API, Open Graph, sitemap.ts и robots.ts",
        "Серверные компоненты; «use client» — только у анимационного слоя и мобильного меню",
        "Tailwind CSS 4: дизайн-токены в @theme, без runtime-стилей",
        "Анимации без библиотек: Canvas 2D, IntersectionObserver и CSS-переходы вместо GSAP/Framer Motion",
        "Доступность: семантика, видимый фокус, поддержка prefers-reduced-motion",
      ],
    },
  },
  {
    slug: "orders-dashboard",
    index: "02",
    title: "Панель управления заказами",
    kind: "SPA · React",
    status: "planned",
    tagline:
      "Мини-CRM для заказов: авторизация и роли, таблицы с фильтрами в URL, CRUD-формы, дашборд с метриками и оптимистичные обновления.",
    stack: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "React Router",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
    ],
  },
  {
    slug: "job-board",
    index: "03",
    title: "Job Board — поиск вакансий",
    kind: "SSR · Next.js",
    status: "planned",
    tagline:
      "Сервис вакансий с SSR-каталогом, фильтрами в searchParams, ISR-страницами вакансий, откликами через Server Actions и кабинетом работодателя.",
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Auth.js",
      "Drizzle ORM",
      "PostgreSQL",
      "Zod",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
