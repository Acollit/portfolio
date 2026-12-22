export interface Skill {
  name: string;
  note?: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

// TODO: оставьте только то, что готовы защитить на собеседовании и подтвердить кодом.
// Список собран под план портфолио (PLAN.md в корне pet-projects) — сокращайте смело.
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "React 19", note: "хуки, композиция, Suspense" },
      { name: "Next.js (App Router)", note: "RSC, SSR / SSG / ISR" },
      { name: "TypeScript", note: "строгая типизация, дженерики" },
      { name: "React Router", note: "SPA-маршрутизация, lazy-роуты" },
      { name: "Redux Toolkit + RTK Query", note: "состояние и кэш API" },
      { name: "TanStack Query", note: "серверное состояние на клиенте" },
      { name: "Zustand", note: "локальное UI-состояние" },
      { name: "React Hook Form + Zod", note: "формы и валидация" },
      { name: "Tailwind CSS 4 · SCSS", note: "вёрстка, дизайн-токены" },
    ],
  },
  {
    title: "Качество",
    items: [
      { name: "Vitest + React Testing Library", note: "юнит- и компонентные тесты" },
      { name: "Playwright", note: "e2e-сценарии" },
      { name: "MSW", note: "моки API в тестах и демо" },
      { name: "ESLint + Prettier", note: "единый стиль кода" },
      { name: "Lighthouse · DevTools", note: "производительность и доступность" },
    ],
  },
  {
    title: "Инструменты",
    items: [
      { name: "Git + GitHub", note: "ветки, PR, осмысленная история" },
      { name: "GitHub Actions", note: "CI: lint → typecheck → test → build" },
      { name: "Vite", note: "сборка SPA-проектов" },
      { name: "Vercel · Netlify", note: "деплой и превью" },
      { name: "Docker", note: "базовая контейнеризация" },
      { name: "Payload CMS", note: "headless CMS на Next.js" },
    ],
  },
];
