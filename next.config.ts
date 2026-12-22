import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Корень проекта для Turbopack: выше по дереву есть чужой package-lock.json,
  // без этого Next.js выбирает корнем C:\work\vite-projects
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  // Статический экспорт: `next build` собирает готовые HTML/CSS/JS в папку out/
  output: "export",
  // Маршруты вида /projects/portfolio/ (index.html в папке) — работают на любом статическом хостинге
  trailingSlash: true,
  images: {
    // Оптимизация изображений на сервере недоступна в статическом экспорте
    unoptimized: true,
  },
};

export default nextConfig;
