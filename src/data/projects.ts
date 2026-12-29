// Проекты портфолио. Карточки на главной и страницы кейсов /projects/[slug]/ строятся из этого файла.
// Статус "ready" + заполненный caseStudy = у проекта появляется страница-кейс.
// Готовые проекты без caseStudy показывают прямые ссылки на живой сайт (demo) и репозиторий (code).
// Коммерческие и учебные работы перенесены из публичных репозиториев GitHub (github.com/Acollit).

export type ProjectStatus = "ready" | "in-progress" | "planned";

/** Группа для страницы /projects/: личные пет-проекты, клиентские работы и учебные лендинги */
export type ProjectCategory = "pet" | "client" | "study";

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
  /** Короткая пометка типа и технологии: «SPA · React», «E-commerce · WooCommerce» */
  kind: string;
  status: ProjectStatus;
  category: ProjectCategory;
  /** Показывать в краткой версии на главной */
  featured?: boolean;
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

/** Порядок групп на странице /projects/ */
export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "pet", label: "Личные проекты" },
  { id: "client", label: "Коммерческие проекты" },
  { id: "study", label: "Учебные проекты" },
];

const GITHUB = "https://github.com/Acollit";

export const projects: Project[] = [
  {
    slug: "portfolio",
    index: "01",
    title: "Сайт-портфолио",
    kind: "SSG · Next.js",
    status: "ready",
    category: "pet",
    featured: true,
    tagline:
      "Статический сайт на Next.js App Router: страницы кейсов, SEO-метаданные, экспорт в статику и анимации в духе Dot Matrix. Тот сайт, который вы сейчас открыли.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    links: { demo: "https://acollit.ru/", code: `${GITHUB}/portfolio` },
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
    slug: "job-tracker",
    index: "02",
    title: "Отклики — трекер поиска работы",
    kind: "SPA · React + REST API",
    status: "ready",
    category: "pet",
    tagline:
      "Личный трекер поиска работы: отклики, статусы и напоминания, таблица и канбан с фильтрами в URL, дашборд с воронкой и конверсией, экспорт и импорт данных.",
    stack: [
      "React 19",
      "TypeScript",
      "React Router",
      "Redux Toolkit",
      "RTK Query",
      "React Hook Form",
      "Zod",
      "TanStack Table",
      "Recharts",
      "dnd-kit",
      "Tailwind CSS 4",
      "PHP 8.2",
      "SQLite",
      "Vitest",
      "Playwright",
    ],
    links: { demo: "https://otkliki.acollit.ru/", code: `${GITHUB}/job-tracker` },
    caseStudy: {
      problem:
        "При активном поиске работы десятки откликов теряются в заметках и переписках: непонятно, куда уже отправлено резюме, где ждут ответа и когда пора напомнить о себе. Нужен инструмент, которым пользуюсь сам, а не демо с выдуманными заказами.",
      solution:
        "SPA на React 19, React Router, Redux Toolkit + RTK Query, React Hook Form + Zod и TanStack Table; бэкенд — REST API на PHP 8.2 с SQLite без фреймворка, развёрнутый на шаред-хостинге. Отклики ведутся через таблицу с фильтрами и канбан с drag-and-drop, статусы меняются оптимистично, переходы проверяет сервер, а дашборд считает воронку, конверсию, среднее время до ответа и просроченные напоминания. Есть демо-аккаунт, экспорт в JSON/CSV и импорт без потерь.",
      result:
        "Проект работает на otkliki.acollit.ru; в репозитории 104 unit/компонентных теста, 257 проверок API на PHP и 15 e2e-сценариев Playwright. Lighthouse (mobile): performance 95–100, accessibility 100 на всех проверенных страницах.",
      highlights: [
        "Полный CRUD откликов, статусы с историей переходов и проверкой на сервере",
        "Таблица TanStack Table (сортировка, фильтр, пагинация, поиск) и канбан на dnd-kit; фильтры и вид хранятся в URL",
        "Оптимистичное обновление статуса в RTK Query с откатом кэша и тостом при ошибке",
        "Дашборд на Recharts: воронка, конверсия, время до ответа, активность по неделям, источники, «требуют внимания»",
        "Экспорт JSON/CSV с защитой от формул Excel и идемпотентный импорт с отчётом",
        "Собственный API на PHP 8.2 + SQLite: сессии в HttpOnly/Secure cookie, password_hash, rate limit, изоляция данных пользователей",
        "БД вне вебрута; публикация статики и API по rsync из GitHub Actions",
        "Vitest + Testing Library + MSW, PHP-тесты API, Playwright; адаптив от 360px, prefers-reduced-motion, Lighthouse ≥ 95",
      ],
    },
  },
  {
    slug: "interview",
    index: "03",
    title: "Собеседования — тренажёр Frontend-интервью",
    kind: "SSR · Next.js",
    status: "ready",
    category: "pet",
    tagline:
      "Публичная база вопросов по Frontend с короткими и развёрнутыми ответами, личным прогрессом, избранным, mock-тренировкой на время и редактором контента.",
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Auth.js",
      "Drizzle ORM",
      "PostgreSQL",
      "Server Actions",
      "Zod",
      "React Hook Form",
      "Tailwind CSS 4",
      "Vitest",
      "Playwright",
    ],
    links: { demo: "https://interview.acollit.ru/", code: `${GITHUB}/interview` },
    caseStudy: {
      problem:
        "При подготовке к Frontend-собеседованиям вопросы и ответы расползаются по заметкам и вкладкам: непонятно, что уже знаешь, что стоит повторить и сколько времени занимает ответ. Нужна публичная база с SEO-страницами вопросов и личным кабинетом, где можно отмечать прогресс и тренироваться.",
      solution:
        "Next.js 16 App Router, React 19 и TypeScript strict: публичные страницы на ISR/SSG (главная, темы, 80 страниц вопросов), каталог с фильтрами в URL и Suspense streaming, страница вопроса с Markdown-ответом и JSON-LD QAPage. Персональные действия вынесены в клиентскую панель и Server Actions поверх Auth.js v5 (Credentials + JWT), PostgreSQL и Drizzle ORM; формы валидируются общими Zod-схемами. Mock-тренажёр ведёт таймер, показывает ответ и сохраняет самооценку в историю; редактор с ролями управляет вопросами и темами, а изменения ревалидируют публичные страницы.",
      result:
        "Работает на interview.acollit.ru: Vercel + Neon PostgreSQL, домен через CNAME с автоматическим SSL. 10 тем и 80 вопросов (30 junior / 30 middle / 20 senior), sitemap на 93 URL, 54 unit-теста и 23 e2e-сценария Playwright в GitHub Actions; живой смоук — 39 HTTP-проверок и 25 браузерных шагов без ошибок в консоли.",
      highlights: [
        "80 вопросов по 10 темам: короткий и развёрнутый Markdown-ответ, теги, источники, уровень Junior / Middle / Senior",
        "ISR/SSG для публичного контента: 80 страниц вопросов, canonical, Open Graph и JSON-LD QAPage, sitemap и robots",
        "Каталог /questions: поиск, фильтры по теме и уровню, пагинация в URL, streaming через Suspense",
        "Личный кабинет: оценки «Знаю / Повторить / Не знаю», заметки, избранное и прогресс по темам",
        "Mock-интервью: выбор темы, уровня и длины, таймер, показ ответа, самооценка, процент и история тренировок",
        "Auth.js v5 + Drizzle ORM + PostgreSQL: роли user / editor / admin, проверка прав в каждом Server Action, Zod-валидация",
        "Админка редактора: CRUD вопросов и тем, черновики и публикация с ревалидацией публичных страниц",
        "Демо-аккаунт с детерминированными данными и сбросом, Docker Compose для локального PostgreSQL, CI и e2e на Playwright",
      ],
    },
  },
  {
    slug: "pulse",
    index: "04",
    title: "Пульс — мониторинг доступности и Core Web Vitals",
    kind: "SSR · Next.js + PostgreSQL",
    status: "ready",
    category: "pet",
    featured: true,
    tagline:
      "Сервис мониторинга: проверяет сайты по расписанию, ведёт историю отклика и инцидентов, измеряет Core Web Vitals, присылает алерты в Telegram и публикует статус-страницы.",
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Auth.js",
      "Drizzle ORM",
      "PostgreSQL",
      "Server Actions",
      "Zod",
      "React Hook Form",
      "Tailwind CSS 4",
      "undici",
      "Vitest",
      "Playwright",
    ],
    links: { demo: "https://pulse.acollit.ru/", code: `${GITHUB}/pulse` },
    caseStudy: {
      problem:
        "Сайт может отвечать с ошибкой или быть недоступен, а узнать об этом получается от пользователей. Отдельная задача — замечать деградацию Core Web Vitals до того, как она скажется на трафике. Нужен сервис, который сам проверяет сайты по расписанию, хранит историю, открывает инциденты и присылает уведомления.",
      solution:
        "Next.js 16 App Router, React 19 и TypeScript strict; Auth.js v5 (Credentials + JWT), PostgreSQL и Drizzle ORM, Server Actions с проверкой владельца и лимитом реальных мониторов. Проверки идут через undici с повторной DNS-проверкой и прибитым к проверенному IP соединением: разрешены только http/https, локальные, приватные и зарезервированные адреса заблокированы, редиректы ограничены, ключевое слово ищется в первых 512 КБ ответа. Машина состояний pending / up / degraded / down открывает инцидент после порога сбоев и закрывает его при восстановлении; частичный уникальный индекс не даёт держать два активных инцидента. Уведомления в Telegram приходят после одноразовой привязки чата по коду и deep-link, доставки логируются. Core Web Vitals измеряются через mobile PageSpeed Insights API и показываются в карточке монитора, а публичные статус-страницы и демо-аккаунт с детерминированными данными дают посмотреть продукт без регистрации.",
      result:
        "Работает на pulse.acollit.ru: Vercel + Neon PostgreSQL, домен через CNAME с автоматическим SSL, расписание — GitHub Actions (проверки каждые 5 минут, Core Web Vitals каждые 30 минут). В репозитории 137 unit/компонентных тестов и 16 e2e-сценариев Playwright; CI прогоняет lint, typecheck, тесты, миграции, сборку и e2e. Живая проверка: /api/health отвечает 200 при доступной БД, cron-эндпоинты без секрета возвращают 401, с секретом — 200.",
      highlights: [
        "HTTP-проверки: таймаут, редиректы до 5, ключевое слово в теле, статус и время отклика; порог сбоев и плавные переходы up / degraded / down",
        "Защита от SSRF: только http/https, блокировка localhost и приватных IPv4/IPv6, повторная DNS-проверка и pinned lookup перед запросом",
        "Инциденты: один активный на монитор (частичный уникальный индекс), автозакрытие при восстановлении, история без дублей",
        "Алерты в Telegram: привязка чата по одноразовому коду и deep-link, webhook с проверкой секрета, down и recovery без повторов",
        "Core Web Vitals: mobile PageSpeed Insights (LCP, CLS, INP, TBT, TTFB), ручной замер и плановые проверки с учётом квоты API",
        "Публичные статус-страницы /status и /status/[slug], SEO-метаданные, Open Graph, sitemap и robots",
        "Безопасность: Auth.js v5 (Credentials + JWT), bcryptjs, Zod-валидация, проверка владельца в каждом Server Action, read-only демо-аккаунт",
        "Детерминированный демо-сид с историей проверок, инцидентами и CWV, Docker Compose для локального PostgreSQL, GitHub Actions CI и cron",
      ],
    },
  },

  // --- Коммерческие проекты (клиентские сайты и магазины из резюме) ---
  {
    slug: "stroim-vmeste",
    index: "05",
    title: "Строим вместе — интернет-магазин стройматериалов",
    kind: "E-commerce · WooCommerce",
    status: "ready",
    category: "client",
    featured: true,
    tagline:
      "Интернет-магазин стройматериалов в Иванове: витрина на Vite, кастомная тема WooCommerce, личный кабинет, B2B-сценарии и обмен товарами и заказами с 1С.",
    stack: ["Vite 6", "HTML5", "SCSS (BEM)", "JavaScript", "WordPress", "WooCommerce", "PHP 8.3", "Docker", "MySQL 8"],
    links: { demo: "https://stroivmeste.com", code: `${GITHUB}/Stroim-Vmeste` },
  },
  {
    slug: "zoo-mir",
    index: "06",
    title: "ПродКонтрактИнвест — корма для животных",
    kind: "Корпоративный сайт · Gulp",
    status: "ready",
    category: "client",
    tagline:
      "Многосекционный сайт производителя кормов для животных: каталог продукции, подбор корма, бренды, новости и информация для партнёров.",
    stack: ["Gulp", "HTML5", "SCSS (BEM)", "JavaScript"],
    links: { demo: "https://zoo-mir.ru", code: `${GITHUB}/ZOO-MIR` },
  },
  {
    slug: "penowood-house",
    index: "07",
    title: "Пеновская деревообрабатывающая фабрика",
    kind: "Корпоративный сайт · Gulp",
    status: "ready",
    category: "client",
    tagline:
      "Сайт фабрики по строительству и проектированию домов из бруса: услуги, проекты домов, производство, слайдеры, галереи и формы обратной связи.",
    stack: ["Gulp", "HTML5", "SCSS (BEM)", "JavaScript"],
    links: { demo: "https://house.penowood.ru", code: `${GITHUB}/Penowood-House` },
  },
  {
    slug: "minoksidil",
    index: "08",
    title: "Minoxidillum — сайт бренда",
    kind: "Сайт бренда · Gulp / WordPress",
    status: "ready",
    category: "client",
    tagline:
      "Сайт продукта Minoxidillum: адаптивная вёрстка и анимации на Gulp, тема и плагин для WordPress.",
    stack: ["Gulp", "HTML5", "SCSS (BEM)", "JavaScript", "WordPress", "PHP"],
    links: { demo: "https://minoxidillum.pro", code: `${GITHUB}/Minoksidil` },
  },
  {
    slug: "lider-plus",
    index: "09",
    title: "Лидер Плюс — лендинг",
    kind: "Лендинг · Gulp",
    status: "ready",
    category: "client",
    tagline:
      "Одностраничный сайт компании «Лидер Плюс»: услуги, преимущества, форма заявки, блоки оплаты и контактов, анимации при прокрутке.",
    stack: ["Gulp", "HTML5", "SCSS (BEM)", "JavaScript"],
    links: { demo: "https://gulp-lider-plus.vercel.app", code: `${GITHUB}/Lider-Plus` },
  },
  {
    slug: "labgors",
    index: "10",
    title: "Лаборатория Городской Среды",
    kind: "Корпоративный сайт · WordPress",
    status: "ready",
    category: "client",
    tagline:
      "Адаптивный сайт компании по озеленению и благоустройству: вёрстка по макету Figma на Gulp и WordPress-тема для управления контентом.",
    stack: ["Gulp", "HTML5", "SCSS (BEM)", "JavaScript", "WordPress", "Figma"],
    links: { demo: "https://labgors.ru", code: `${GITHUB}/Labgors.ru` },
  },
  {
    slug: "sozar",
    index: "11",
    title: "СОЗАР — Союз зоопарков и аквариумов России",
    kind: "Многостраничный сайт · WordPress",
    status: "ready",
    category: "client",
    featured: true,
    tagline:
      "Сайт объединения зоопарков и аквариумов: 20 адаптивных страниц, кастомная WordPress-тема с типами записей «Программы» и «События» и Docker-окружение для разработки.",
    stack: ["Vite 6", "HTML5", "SCSS (BEM)", "JavaScript", "WordPress", "PHP 8.3", "Docker", "MySQL 8"],
    links: { demo: "https://sozar.org", code: `${GITHUB}/SOZAR` },
  },
  {
    slug: "polirotang",
    index: "12",
    title: "Полиротанг — сайт и интернет-магазин",
    kind: "E-commerce · OpenCart",
    status: "ready",
    category: "client",
    featured: true,
    tagline:
      "Сайт производителя искусственного ротанга: 9 адаптивных страниц, кастомная тема OpenCart и модуль импорта/экспорта заказов в Excel.",
    stack: ["Gulp 5", "HTML5", "SCSS (BEM)", "JavaScript", "OpenCart", "PHP", "PhpSpreadsheet"],
    links: { demo: "https://polirotang.ru", code: `${GITHUB}/Polirotang` },
  },
  {
    slug: "avrora-it",
    index: "13",
    title: "Аврора-ИТ — лендинг ЛИМС «Луч»",
    kind: "Лендинг · Gulp",
    status: "ready",
    category: "client",
    tagline:
      "Лендинг лабораторной информационной системы «Луч»: 12 смысловых секций, слайдеры, галерея сертификатов, форма заявки с валидацией и маской телефона.",
    stack: ["Gulp 5", "HTML5", "SCSS (BEM)", "JavaScript", "Swiper", "lightgallery", "AOS", "JustValidate"],
    links: { demo: "https://avrora-it.ru", code: `${GITHUB}/Avrora-IT` },
  },

  // --- Учебные проекты (практика вёрстки и JavaScript, демо на GitHub Pages) ---
  {
    slug: "todo-app",
    index: "14",
    title: "Todo App",
    kind: "Учебный проект · JavaScript",
    status: "ready",
    category: "study",
    tagline: "Учебный проект на JavaScript: приложение для списка задач.",
    stack: ["HTML", "SCSS", "JavaScript", "Gulp"],
    links: { demo: "https://acollit.github.io/Todo-App/", code: `${GITHUB}/Todo-App` },
  },
  {
    slug: "age-calculator",
    index: "15",
    title: "Калькулятор возраста",
    kind: "Учебный проект · JavaScript",
    status: "ready",
    category: "study",
    tagline: "Учебный проект на JavaScript: калькулятор возраста.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: { demo: "https://acollit.github.io/Age-Calculator/", code: `${GITHUB}/Age-Calculator` },
  },
  {
    slug: "rogoschool-landing",
    index: "16",
    title: "Rogo School — лендинг",
    kind: "Учебный лендинг · HTML / SCSS",
    status: "ready",
    category: "study",
    tagline: "Учебный лендинг Rogo School на HTML, SCSS и JavaScript.",
    stack: ["HTML", "SCSS", "JavaScript"],
    links: { demo: "https://acollit.github.io/Rogoschool-Landing/", code: `${GITHUB}/Rogoschool-Landing` },
  },
  {
    slug: "mntn-landing",
    index: "17",
    title: "MNTN — лендинг",
    kind: "Учебный лендинг · HTML / SCSS",
    status: "ready",
    category: "study",
    tagline: "Учебный лендинг MNTN на HTML, SCSS и JavaScript.",
    stack: ["HTML", "SCSS", "JavaScript"],
    links: { demo: "https://acollit.github.io/MNTN-Landing/", code: `${GITHUB}/MNTN-Landing` },
  },
  {
    slug: "go-surf",
    index: "18",
    title: "Go Surf — лендинг",
    kind: "Учебный лендинг · HTML / SCSS",
    status: "ready",
    category: "study",
    tagline: "Учебный лендинг Go Surf на HTML, SCSS и JavaScript.",
    stack: ["HTML", "SCSS", "JavaScript"],
    links: { demo: "https://acollit.github.io/Go-surf/", code: `${GITHUB}/Go-surf` },
  },
  {
    slug: "vds",
    index: "19",
    title: "VDS — сайт автошколы",
    kind: "Учебный проект · HTML / JS",
    status: "ready",
    category: "study",
    tagline: "Учебный проект: многостраничный сайт автошколы Driving School на HTML, CSS и JavaScript.",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    links: { demo: "https://acollit.github.io/VDS/", code: `${GITHUB}/VDS` },
  },
  {
    slug: "wawe-landing",
    index: "20",
    title: "Wawe — лендинг",
    kind: "Учебный лендинг · HTML / SCSS",
    status: "ready",
    category: "study",
    tagline: "Учебный лендинг Wawe на HTML, SCSS и JavaScript.",
    stack: ["HTML", "SCSS", "JavaScript"],
    links: { demo: "https://acollit.github.io/Wawe-Landing/", code: `${GITHUB}/Wawe-Landing` },
  },
  {
    slug: "artbit",
    index: "21",
    title: "ArtBit — лендинг",
    kind: "Учебный лендинг · HTML / SCSS",
    status: "ready",
    category: "study",
    tagline: "Учебный лендинг ArtBit на HTML, SCSS и JavaScript.",
    stack: ["HTML", "SCSS", "JavaScript"],
    links: { demo: "https://acollit.github.io/ArtBit/", code: `${GITHUB}/ArtBit` },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
