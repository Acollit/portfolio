"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useTileTransition } from "./TileTransition";

type TileLinkProps = Omit<ComponentProps<typeof Link>, "href" | "prefetch"> & {
  /** Внутренний маршрут: "/projects/", "/projects/portfolio/", "/#skills" и т.п. */
  href: string;
};

/*
 * Ссылка для переходов между страницами: запускает tile-переход без перезагрузки документа.
 * Prefetch отключён намеренно: при статическом экспорте prefetch динамического маршрута
 * /projects/[slug] запрашивает отсутствующие RSC-сегменты и даёт 404 в консоли.
 *
 * Модифицированные клики (Ctrl/Cmd/Shift/Alt, средняя кнопка), target="_blank" и скачивание
 * не перехватываются — их обрабатывает Next.js Link или сам браузер.
 */
export function TileLink({ href, onClick, ...props }: TileLinkProps) {
  const navigate = useTileTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (props.target && props.target !== "_self") return;
    if (props.download !== undefined) return;

    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;

    const samePage = url.pathname === window.location.pathname && url.search === window.location.search;
    if (samePage) {
      // Якорь на текущей странице — обычный плавный скролл (его обработает Link / браузер)
      if (url.hash) return;
      // Ссылка на ту же страницу без якоря (например, логотип на главной) — плавно наверх
      event.preventDefault();
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }

    event.preventDefault();
    // Активация с клавиатуры приходит с clientX/Y = 0 — раскрываем плитки от центра экрана
    const keyboard = event.detail === 0;
    const originX = keyboard ? window.innerWidth / 2 : event.clientX;
    const originY = keyboard ? window.innerHeight / 2 : event.clientY;
    navigate(href, originX, originY);
  };

  return <Link href={href} prefetch={false} onClick={handleClick} {...props} />;
}
