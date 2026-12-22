# Сайт-портфолио

Личный сайт-портфолио Frontend-разработчика: главная с краткими версиями разделов, отдельные страницы
проектов, опыта, «Обо мне» и контактов, страницы кейсов и SEO-разметка. Собран на Next.js 16 (App Router)
в режиме статической генерации (SSG). Факты в контенте сверены с резюме на hh.ru.

**Демо:** [acollit.ru](https://acollit.ru/) · **Репозиторий:** [Acollit/portfolio](https://github.com/Acollit/portfolio)

## Стек

- **Next.js 16** — App Router, `output: "export"`, `trailingSlash: true`
- **React 19** — серверные компоненты по умолчанию
- **TypeScript** (strict)
- **Tailwind CSS 4** — дизайн-токены в `@theme`
- **next/font** — Manrope, JetBrains Mono, Playfair Display
- **Анимации без библиотек** — Canvas 2D, IntersectionObserver, CSS-переходы и `@keyframes`

## Возможности

- Главная: hero, «Стек» и краткие версии проектов, опыта, «Обо мне» и контактов.
- Отдельные страницы разделов: `/projects/`, `/experience/`, `/about/`, `/contacts/`.
- 20 проектов в трёх группах: личные, коммерческие (клиентские сайты и магазины) и учебные — из публичных
  репозиториев GitHub. Готовые работы открывают кейс или ведут на живой сайт и исходный код.
- Кейсы `/projects/[slug]/` генерируются из `src/data/projects.ts` через `generateStaticParams`.
- Клиентские переходы между страницами без перезагрузки с tile-анимацией (`TileLink` → `TileTransition`).
- Интро с точечной матрицей (раз за сессию, можно пропустить и повторить), «живой» фон, reveal при скролле,
  инверсия карточек проектов.
- SEO: Metadata API, `generateMetadata`, canonical, `sitemap.xml`, `robots.txt`, Open Graph и Twitter Card
  с картинкой 1200×630, JSON-LD (`WebSite`, `Person`, `BreadcrumbList`, `CreativeWork`).
- Яндекс.Метрика (счётчик `109289670`): Вебвизор, карта кликов, ecommerce в `dataLayer`, учёт SPA-переходов.
- Тёмная тема, адаптив от 360px, видимый фокус, поддержка `prefers-reduced-motion`.
- 404-страница, favicon, публичное резюме hh.ru.

## Структура

```
src/
├── app/            # layout, главная, /projects/, /experience/, /about/, /contacts/,
│                   # кейс /projects/[slug]/, 404, sitemap.ts, robots.ts, globals.css,
│                   # opengraph-image.png и twitter-image.png (картинки для соцсетей 1200×630)
├── components/
│   ├── analytics/  # YandexMetrika — счётчик Метрики
│   ├── fx/         # DotMatrix (интро + фон), ScrollReveal, TileTransition, TileLink, ReplayIntroButton
│   ├── layout/     # Header, Footer
│   ├── sections/   # Hero, Projects, Experience, Skills, About, Contact (variant: preview | page)
│   ├── seo/        # JsonLd — вставка микроразметки
│   └── ui/         # SectionHeading, MoreLink, иконки
├── data/           # весь контент сайта: profile, experience, projects, skills
└── lib/            # site.ts (адрес сайта), seo.ts (JSON-LD, Open Graph), ui.ts (классы кнопок)
scripts/            # deploy-regru.sh — выкладка out/ на reg.ru по SSH (rsync)
.github/workflows/  # deploy.yml — lint, typecheck, build, деплой на GitHub Pages и (опционально) на reg.ru
public/             # CNAME (acollit.ru), .nojekyll, favicon
```

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в out/
npm run preview    # локальный просмотр out/
npm run lint
npm run typecheck
```

Переменные окружения (см. `.env.example`):

| Переменная | Назначение | По умолчанию |
|------------|------------|--------------|
| `NEXT_PUBLIC_SITE_URL` | Публичный адрес для canonical, Open Graph, sitemap и robots | `https://acollit.ru` |
| `NEXT_PUBLIC_YM_ID` | ID счётчика Яндекс.Метрики | `109289670` |
| `NEXT_PUBLIC_YANDEX_VERIFICATION` | Мета-тег подтверждения Яндекс.Вебмастера | не выводится |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Мета-тег подтверждения Google Search Console | не выводится |

## SEO и метрика

- **Индексация:** `robots.txt` разрешает обход и указывает `Host` и `Sitemap`; `sitemap.xml` включает главную,
  разделы и страницы кейсов. У каждой страницы свои `title`, `description`, canonical и Open Graph.
- **Яндекс.Вебмастер:** добавьте `https://acollit.ru/`, подтвердите владение мета-тегом — вставьте код из
  Вебмастера в `NEXT_PUBLIC_YANDEX_VERIFICATION` (GitHub → Settings → Secrets and variables → Actions → Variables),
  затем пересоберите сайт. Sitemap можно добавить вручную: `https://acollit.ru/sitemap.xml`.
- **Google Search Console:** добавьте `https://acollit.ru/`, код подтверждения — в `NEXT_PUBLIC_GOOGLE_VERIFICATION`,
  карта сайта — `https://acollit.ru/sitemap.xml`.
- **Яндекс.Метрика:** `YandexMetrika` подключает счётчик после гидратации (`next/script`, `afterInteractive`)
  с `ssr: true` — Метрика учитывает переходы по History API, поэтому клиентские переходы между разделами
  считаются как просмотры. Для посетителей без JS остаётся `noscript`-пиксель.
- **Картинки для соцсетей:** `src/app/opengraph-image.png` и `twitter-image.png` (1200×630) отдаются
  с корректным `Content-Type: image/png`; alt-тексты — в соседних `*.alt.txt`.

## Контент

Весь контент лежит в `src/data/` и не зашит в JSX:

- `profile.ts` — имя, контакты, ссылка на резюме, тексты «Обо мне», принципы;
- `experience.ts` — места работы: компания, роль, период, задачи, стек;
- `projects.ts` — проекты и их кейсы: `category` (группа), `featured` (показ на главной), `links` (демо и код),
  `status: "ready"` + `caseStudy` добавляют страницу кейса, без `caseStudy` карточка ведёт на внешние ссылки;
- `skills.ts` — группы навыков.

## Как это устроено

- **SSG:** `output: "export"` собирает готовый HTML/CSS/JS в `out/` — сайт работает на любом статическом хостинге.
- **Минимум клиентского JS:** `"use client"` только у `Header` и `fx/*`; контент рендерится сервером.
- **Переходы без перезагрузки:** `TileLink` — это `next/link` с `prefetch={false}`. По клику экран закрывается
  плитками, затем `router.push(href)` подменяет страницу, а `TileTransition` по смене `usePathname` открывает её.
  Prefetch отключён, потому что в статике prefetch динамического `/projects/[slug]` даёт 404 на RSC-сегменты.
- **Анимации без GSAP / Framer Motion:** эффектам сайта хватает Canvas 2D, IntersectionObserver и CSS — ноль
  лишних килобайт и полный контроль над `prefers-reduced-motion`. GSAP подключается, когда нужны таймлайны.
- **Интро без вспышки контента:** inline-скрипт в `<head>` выставляет `data-intro="pending"` до первой
  отрисовки; при `prefers-reduced-motion` интро, плитки и reveal отключены, контент виден сразу.
- **Микроразметка:** JSON-LD вставляется серверными компонентами (`JsonLd`): `WebSite` + `Person` в `layout`,
  `BreadcrumbList` на внутренних страницах, `CreativeWork` на странице кейса.

## Деплой

Пуш в `main` (или ручной запуск во вкладке Actions) запускает `.github/workflows/deploy.yml`:
`lint` → `typecheck` → `build` → публикация. Статика из `out/` уходит в два места:

1. **GitHub Pages** — всегда, через `actions/deploy-pages` (запасной вариант; кастомный домен задан
   в `public/CNAME`, `public/.nojekyll` отключает Jekyll, `trailingSlash: true` даёт совместимые
   со статикой маршруты).
2. **reg.ru (SSH/rsync)** — если в репозитории заданы секреты. Шаг `scripts/deploy-regru.sh` по SSH-ключу
   синхронизирует `out/` с каталогом сайта, удаляет устаревшие файлы прошлых сборок, не трогая
   `.well-known`, `.htaccess` и файлы подтверждения `yandex_*.html`. Пока секретов нет, шаг пропускается,
   workflow остаётся зелёным.

Секреты для reg.ru: **Settings → Secrets and variables → Actions → New repository secret**:

| Секрет | Что указать |
|--------|-------------|
| `SSH_HOST` | сервер хостинга: `31.31.198.99` (он же `server4.hosting.reg.ru`) |
| `SSH_USER` | логин хостинга: `u2434303` |
| `SSH_PRIVATE_KEY` | приватный SSH-ключ ed25519 для деплоя (публичная часть добавлена в `~/.ssh/authorized_keys` на хостинге) |
| `SSH_SERVER_DIR` | необязательно; каталог сайта, по умолчанию `/var/www/u2434303/data/www/acollit.ru/` |

Для доступа по ключу в панели reg.ru должен быть включён **SSH-доступ**. Ключ создаётся один раз:
`ssh-keygen -t ed25519 -C "github-actions-regru-deploy" -f deploy_key`, публичная часть
(`deploy_key.pub`) дописывается в `~/.ssh/authorized_keys` на хостинге, приватная — в секрет
`SSH_PRIVATE_KEY`. После изменения секретов запустите workflow вручную
(Actions → Build and deploy → Run workflow).

**Сейчас `acollit.ru` обслуживается хостингом reg.ru** (A-запись ведёт на `31.31.198.99`), поэтому
именно SSH-выкладка обновляет живой сайт. Если когда-нибудь переключить DNS на GitHub Pages:

| Тип | Имя | Значение |
|-----|-----|----------|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `acollit.github.io` |

После обновления DNS — включить **Enforce HTTPS** в Settings → Pages; SSH-секреты и ключ из
`~/.ssh/authorized_keys` можно удалить.
