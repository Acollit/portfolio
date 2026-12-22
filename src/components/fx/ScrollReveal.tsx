"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * Показ секций при скролле: элементы с атрибутом data-reveal получают класс is-visible,
 * когда входят в зону видимости (нижние ~8% экрана не считаются). Стили — в globals.css.
 * Если интро ещё идёт (html[data-intro="pending"]), показ откладывается до его конца.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    if (items.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const waiting = new Set<Element>();
    let attrObserver: MutationObserver | null = null;

    const flushWaiting = () => {
      waiting.forEach((el) => el.classList.add("is-visible"));
      waiting.clear();
      attrObserver?.disconnect();
      attrObserver = null;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (root.dataset.intro === "pending") {
            waiting.add(entry.target);
            if (!attrObserver) {
              attrObserver = new MutationObserver(() => {
                if (root.dataset.intro !== "pending") flushWaiting();
              });
              attrObserver.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
            }
          } else {
            entry.target.classList.add("is-visible");
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    items.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      attrObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
