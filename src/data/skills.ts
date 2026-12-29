export interface Skill {
  name: string;
  note?: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

// Список собран по резюме на hh.ru: только то, что реально использовалось в работе.
// TODO: убирайте пункты, которые не готовы защитить на собеседовании, и добавляйте новые по мере проектов.
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "React 19", note: "хуки, кастомные хуки, композиция" },
      { name: "Next.js (App Router)", note: "RSC, SSR / ISR / SSG, Server Actions, API routes" },
      { name: "TypeScript", note: "strict, компоненты, хуки, ответы API" },
      { name: "Zod · React Hook Form", note: "общие схемы валидации форм и Server Actions" },
      { name: "JavaScript (ES6+)", note: "SPA-логика, работа с DOM" },
      { name: "React Router", note: "SPA-маршрутизация" },
      { name: "Context API", note: "управление состоянием" },
      { name: "Redux Toolkit", note: "базовый уровень" },
      { name: "GSAP", note: "анимации и сложные UI-эффекты" },
      { name: "HTML5 · CSS3", note: "семантика, Flexbox, Grid" },
      { name: "SCSS (BEM) · Tailwind CSS", note: "вёрстка и дизайн-токены" },
    ],
  },
  {
    title: "CMS и API",
    items: [
      { name: "WordPress", note: "кастомные темы с нуля" },
      { name: "WooCommerce", note: "интернет-магазины на WordPress" },
      { name: "ACF Pro", note: "гибкие структуры контента" },
      { name: "Gutenberg", note: "кастомные блоки" },
      { name: "PHP · MySQL", note: "доработка тем и плагинов" },
      { name: "REST API", note: "fetch / axios, загрузка и ошибки" },
      { name: "PostgreSQL · Drizzle ORM", note: "схема, SQL-миграции, запросы и транзакции" },
      { name: "Auth.js (NextAuth)", note: "Credentials + JWT-сессии, роли и защита маршрутов" },
      { name: "Telegram Bot API", note: "webhook, deep-link и привязка чата" },
      { name: "PageSpeed Insights API", note: "замеры Core Web Vitals и работа с квотами" },
      { name: "1С-Битрикс · Joomla · MODX · OpenCart", note: "знаком с CMS" },
    ],
  },
  {
    title: "Инструменты и качество",
    items: [
      { name: "Git", note: "контроль версий" },
      { name: "Vite · Gulp", note: "сборка проектов" },
      { name: "Figma", note: "работа с макетами" },
      { name: "Vitest · Playwright", note: "unit, компонентные и e2e-сценарии, CI" },
      { name: "Core Web Vitals", note: "lazy loading, кэширование, изображения; замеры через PageSpeed Insights" },
    ],
  },
];
