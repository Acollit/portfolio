# Сайт-портфолио

Личный сайт-портфолио Front-end разработчика: главная страница с проектами, стеком и контактами,
страницы кейсов и базовая SEO-разметка. Одновременно это **проект №1 портфолио** — демонстрация
Next.js App Router в режиме статической генерации (SSG).

Живое демо: _добавить ссылку после деплоя_

## Стек

- **Next.js 16** (App Router, `output: "export"`, `trailingSlash: true`) — статический экспорт в `out/`
- **React 19** — серверные компоненты по умолчанию, `"use client"` только для мобильного меню
- **TypeScript** (strict)
- **Tailwind CSS 4** — дизайн-токены в `@theme`, кастомные утилиты в `globals.css`
- **next/font** — Manrope, JetBrains Mono, Playfair Display (с поддержкой кириллицы)

## Возможности

- Главная: hero, проекты, стек, «Обо мне», контакты — одностраничник с якорной навигацией.
- Страницы кейсов `/projects/[slug]/` — генерируются из `src/data/projects.ts` через `generateStaticParams`.
- SEO: Metadata API, `generateMetadata` для кейсов, `sitemap.xml`, `robots.txt`, Open Graph, canonical.
- Тёмная тема, адаптив от 360px, видимый фокус, поддержка `prefers-reduced-motion`.
- 404-страница, favicon (`src/app/icon.svg`).
- Единственный клиентский компонент — шапка с мобильным меню (закрытие по Escape, `aria-expanded`).

## Структура

```
src/
├── app/
│   ├── layout.tsx              # шрифты, метаданные, <html>/<body>
│   ├── page.tsx                # главная: собирает секции
│   ├── globals.css             # токены Tailwind 4, базовые стили, анимация rise
│   ├── not-found.tsx           # 404
│   ├── robots.ts               # robots.txt
│   ├── sitemap.ts              # sitemap.xml
│   ├── icon.svg                # favicon
│   └── projects/[slug]/page.tsx # страница кейса (SSG)
├── components/
│   ├── layout/                 # Header, Footer
│   ├── sections/               # Hero, Projects, Skills, About, Contact
│   └── ui/                     # SectionHeading, иконки
├── data/                       # ← ВЕСЬ КОНТЕНТ САЙТА
│   ├── profile.ts              # имя, контакты, тексты, принципы
│   ├── projects.ts             # проекты и их кейсы
│   └── skills.ts               # группы навыков
└── lib/
    ├── site.ts                 # адрес сайта из NEXT_PUBLIC_SITE_URL
    └── ui.ts                   # общие классы кнопок
```

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # сборка статики в out/
npm run preview    # локальный просмотр out/ (npx serve out)
npm run lint
npm run typecheck
```

Переменные окружения: скопируйте `.env.example` в `.env.local` и укажите `NEXT_PUBLIC_SITE_URL`.
Без переменной подставляется `https://example.com`.

## Как обновлять контент

1. **Личные данные и тексты** — `src/data/profile.ts`: имя, почта, GitHub, Telegram, ссылка на резюме,
   заголовок hero, абзацы «Обо мне», принципы. Пустые ссылки просто не отображаются.
2. **Проекты** — `src/data/projects.ts`: карточка на главной строится из любого элемента массива.
   Чтобы у проекта появилась страница-кейс, укажите `status: "ready"` и заполните `caseStudy`.
   Ссылки `links.demo` и `links.code` показываются кнопками на странице кейса.
3. **Навыки** — `src/data/skills.ts`: оставляйте только то, что готовы защитить на собеседовании.

## Деплой

Сайт статический: после `npm run build` достаточно раздать содержимое `out/`.

- **Vercel** — импортировать репозиторий, framework Next.js, добавить `NEXT_PUBLIC_SITE_URL`.
- **Netlify** — build command `npm run build`, publish directory `out`.
- **GitHub Pages** — залить `out/` (например, через `actions/deploy-pages`); `trailingSlash: true`
  уже даёт совместимые маршруты `.../index.html`.

После деплоя: прописать реальный домен в `NEXT_PUBLIC_SITE_URL`, добавить ссылки на демо и
репозиторий в `src/data/projects.ts`, обновить статус в `PLAN.md` в корне `pet-projects`.

## Решения и компромиссы

- **Почему SSG, а не SSR.** Портфолио — почти полностью статический контент. `output: "export"` даёт
  готовый HTML, минимальный JS и деплой на любой хостинг без сервера. SSR-навыки демонстрирует
  проект №3 (Job Board).
- **Почему контент в `src/data`, а не в CMS.** Для трёх проектов и пары абзацев CMS — лишняя
  инфраструктура. Типизированные файлы проще поддерживать и ревьюить; при желании источник данных
  можно заменить на CMS, не трогая компоненты.
- **Почему один клиентский компонент.** Шапка с мобильным меню требует состояния, поэтому помечена
  `"use client"`. Остальные секции — серверные компоненты, их JavaScript в браузер не попадает.
- **Почему карточки проектов — обычные `<a>`, а не `next/link`.** В Next.js 16 при статическом
  экспорте prefetch динамического маршрута `/projects/[slug]` запрашивает служебные RSC-сегменты
  (`__next.projects.$d$slug.txt`), которых нет в статике, — в консоли появляются 404. Переход по
  обычной ссылке грузит готовый HTML без ошибок; якорные ссылки в шапке по-прежнему используют `next/link`.
- **Почему нет библиотеки анимаций.** Достаточно CSS: появление hero-блока один раз при загрузке
  и hover/press-отклики на кнопках и карточках. Бесконечных анимаций нет; при
  `prefers-reduced-motion: reduce` движение отключается.
- **Что можно улучшить.** Open Graph-картинка, переключатель тем, английская версия, реальные
  скриншоты проектов, e2e-тест навигации (Playwright), CI с Lighthouse.

## Чек-лист перед публикацией

- [ ] Заполнены имя, GitHub, Telegram, резюме в `src/data/profile.ts`.
- [ ] Тексты «Обо мне» и навыки переписаны под себя.
- [ ] Указан `NEXT_PUBLIC_SITE_URL` и добавлены ссылки на демо и код в `src/data/projects.ts`.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` проходят без ошибок.
- [ ] Проверены Lighthouse и отображение на 360px / 768px / 1440px.
