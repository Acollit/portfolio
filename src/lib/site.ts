/**
 * Публичный адрес сайта. Используется для canonical-ссылок, Open Graph, sitemap и robots.
 * Прод-домен — https://acollit.ru; переменная NEXT_PUBLIC_SITE_URL при сборке может его переопределить
 * (см. .env.example и .github/workflows/deploy.yml).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://acollit.ru").replace(/\/+$/, "");
