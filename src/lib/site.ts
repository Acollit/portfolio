/**
 * Публичный адрес сайта. Используется для canonical-ссылок, Open Graph, sitemap и robots.
 * Задаётся переменной окружения NEXT_PUBLIC_SITE_URL при сборке (см. .env.example).
 * TODO: после деплоя подставьте реальный домен.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/+$/, "");
