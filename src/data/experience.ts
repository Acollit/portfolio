// Опыт работы и образование — перенесены из резюме на hh.ru (см. profile.resumeUrl).
// Даты и формулировки сверяйте с актуальным резюме, если оно меняется.

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  duration: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  year: string;
  location: string;
}

export const experience: ExperienceItem[] = [
  {
    company: "Ulaev Agency",
    role: "Frontend-разработчик",
    period: "Январь 2026 — Декабрь 2026",
    duration: "1 год",
    summary:
      "Клиентские сайты агентства: вёрстка, React-блоки и SPA-разделы, интеграция с CMS и REST API. Единственный frontend-разработчик в команде из трёх человек.",
    highlights: [
      "Разрабатывал и поддерживал фронтенд клиентских сайтов на Gulp, SCSS (BEM) и Vite; встраивал React-компоненты и как SPA-разделы, и как точечные интерактивные блоки внутри обычных страниц.",
      "Интегрировал вёрстку с админ-панелью и серверной частью, выполнял посадку на CMS; подключал REST API с обработкой состояний загрузки и ошибок.",
      "Рефакторил действующие проекты: убирал дублирование стилей, переводил компоненты на переиспользуемые модули; диагностировал и исправлял баги с анализом первопричин.",
      "Оптимизировал производительность и Core Web Vitals: lazy loading изображений, современные форматы, чистка неиспользуемого кода — сократил время загрузки страниц.",
    ],
    stack: ["React", "React Router", "Context API", "Gulp", "SCSS (BEM)", "Vite", "Figma", "REST API", "CMS"],
  },
  {
    company: "Фриланс",
    role: "Frontend-разработчик",
    period: "Август 2023 — Январь 2026",
    duration: "2 года 6 месяцев",
    summary:
      "Проекты под ключ: от адаптивной вёрстки по макетам Figma и React-интерфейсов до WordPress-тем, GSAP-анимаций и сопровождения после релиза.",
    highlights: [
      "Разрабатывал SPA и интерактивные интерфейсы на React: функциональные компоненты, хуки, кастомные хуки для форм, debounce и запросов к API; роутинг на React Router и состояние через Context API.",
      "Работал с Next.js: файловый роутинг, App Router, серверные и клиентские компоненты, SSR и SSG, API routes.",
      "Интегрировал REST API через fetch и axios с обработкой загрузки и ошибок и кэшированием; типизировал компоненты, пропсы, хуки и ответы API на TypeScript.",
      "Делал анимации и сложные UI-эффекты на GSAP, в том числе внутри React-компонентов; применял code splitting и lazy loading.",
      "Разрабатывал кастомные темы WordPress с нуля, включая WooCommerce, ACF Pro, собственные Gutenberg-блоки и плагины; оптимизировал сайты: кэширование, lazy loading, изображения, базовая SEO.",
      "Вёл прямую работу с заказчиками: сбор требований, оценка сроков, презентация решений и поддержка после сдачи.",
    ],
    stack: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "GSAP",
      "WordPress",
      "WooCommerce",
      "ACF Pro",
      "Gutenberg",
      "HTML5",
      "CSS3",
      "Gulp",
      "Vite",
      "REST API",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "Самарский государственный колледж сервисных технологий и дизайна",
    degree: "Среднее специальное",
    year: "2025",
    location: "Самара",
  },
];
