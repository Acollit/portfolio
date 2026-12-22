// Личные данные и тексты портфолио. Компоненты читают их отсюда — правьте без изменения кода.
// Источник фактов — резюме на hh.ru (см. resumeUrl); ничего не добавляем «для красоты».

export interface ProfileFact {
  label: string;
  value: string;
}

export interface HeroTitleLine {
  text: string;
  accent?: boolean;
}

export interface Principle {
  title: string;
  text: string;
}

export const profile = {
  /** Имя или ник — используется в шапке, подвале и метаданных */
  name: "Acollit",
  role: "Frontend-разработчик",
  specialization: "React / Next.js",
  city: "Самара",
  location: "Самара · удалённо / гибрид",
  /** Условия из резюме hh.ru — показываются на странице /contacts/ */
  workFormat: "Удалённо · гибрид · на месте работодателя",
  employment: "Постоянная работа · подработка",
  availability: "Открыт к предложениям",
  /** Общий стаж по резюме hh.ru */
  experience: "3 года 5 месяцев",

  email: "acollit9@gmail.com",
  /** Ссылки: пустая строка — блок просто не отображается в интерфейсе */
  github: "", // TODO: например "https://github.com/username"
  telegram: "", // TODO: например "https://t.me/username"
  /** Публичное резюме на hh.ru — показывается кнопкой «Открыть резюме» в hero */
  resumeUrl: "https://samara.hh.ru/resume/00cbf781ff0e9c0e550039ed1f414b684c6e52",

  metaDescription:
    "Портфолио Frontend-разработчика с опытом 3 года 5 месяцев: React, Next.js, TypeScript, GSAP, WordPress и WooCommerce. SPA-разделы, адаптивная вёрстка, интеграция с REST API и CMS.",

  hero: {
    lead: "Frontend-разработчик",
    stack: "React · Next.js · TypeScript",
    /** Строки заголовка. accent: true — слово выделяется акцентным шрифтом */
    title: [
      { text: "Интерфейсы," },
      { text: "которые" },
      { text: "работают", accent: true },
      { text: "на результат." },
    ] as HeroTitleLine[],
    description:
      "Разрабатываю сайты и интерфейсы на React и Next.js: от адаптивной вёрстки по макетам Figma до интеграции с REST API и CMS. Был единственным frontend-разработчиком в команде из трёх человек, на фрилансе вёл проекты от макета до релиза и поддержки.",
    facts: [
      { label: "Опыт", value: "3 года 5 месяцев" },
      { label: "Стек", value: "React · Next.js · TypeScript" },
      { label: "Формат", value: "Удалённо · гибрид · Самара" },
    ] as ProfileFact[],
  },

  about: [
    "Frontend-разработчик с опытом 3 года 5 месяцев. Создаю сайты под ключ и развиваю интерфейсы на React: вёрстка по макетам Figma, SPA-разделы и точечные интерактивные блоки, интеграция с REST API и CMS, поддержка и доработка действующих проектов.",
    "В Ulaev Agency был единственным frontend-специалистом в команде из трёх человек: отвечал за фронтенд клиентских сайтов на Gulp, SCSS (BEM) и Vite, оптимизировал загрузку и Core Web Vitals, рефакторил кодовую базу и разбирал баги до первопричины. На фрилансе собирал проекты на React, Next.js и WordPress с нуля — включая анимации на GSAP, кастомные темы WooCommerce и Gutenberg-блоки.",
  ],

  principles: [
    {
      title: "Веду проект сам",
      text: "На фрилансе проходил путь от сбора требований и макета до релиза и поддержки после сдачи.",
    },
    {
      title: "Ищу первопричину",
      text: "Диагностирую баги до причины, а не симптома, — чтобы они не возвращались в следующих релизах.",
    },
    {
      title: "Слежу за скоростью",
      text: "Lazy loading, современные форматы изображений, чистка кода и Core Web Vitals — часть обычной работы.",
    },
  ] as Principle[],
};
