"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * Tile-переход между главной и страницей кейса: экран закрывается сеткой 12×8
 * из лаймовых плиток, которые раскрываются от точки клика (задержка ∝ расстоянию),
 * затем происходит обычный переход по ссылке. На новой странице inline-скрипт из
 * layout.tsx до первой отрисовки ставит data-tiles="arrive", и плитки так же
 * radially схлопываются от центра, открывая контент.
 *
 * Ссылки помечаются атрибутом data-tiles. Для переходов внутри одной страницы
 * (якоря) и при prefers-reduced-motion перехват не срабатывает.
 */

const COLS = 12;
const ROWS = 8;
const NAV_KEY = "tile-nav";
/** Задержка на плитку, секунд на единицу расстояния в клетках */
const STAGGER = 0.03;
/** Сколько ждём, прежде чем уйти по ссылке (плитки успевают закрыть экран) */
const COVER_MS = 860;
/** Сколько живёт анимация прибытия (макс. задержка + длительность) */
const ARRIVE_MS = 900;

function delayFor(col: number, row: number, originCol: number, originRow: number) {
  return Math.hypot(col - originCol, row - originRow) * STAGGER;
}

const centerDelays = Array.from({ length: COLS * ROWS }, (_, i) =>
  delayFor(i % COLS, Math.floor(i / COLS), (COLS - 1) / 2, (ROWS - 1) / 2),
);

type Cover = { id: number; delays: number[] };

export function TileTransition() {
  const [cover, setCover] = useState<Cover | null>(null);
  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Прибытие: плитки уже видны (CSS + data-tiles="arrive"), доигрываем раскрытие и убираем флаг
    let arriveTimer: number | null = null;
    if (root.dataset.tiles === "arrive") {
      arriveTimer = window.setTimeout(() => {
        delete root.dataset.tiles;
      }, ARRIVE_MS);
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[data-tiles]") : null;
      if (!target) return;
      if (target.target && target.target !== "_self") return;

      const url = new URL(target.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Якорь на текущей странице — обычное поведение браузера, без плиток
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      if (reducedMotion) return; // без анимации: ссылка отработает как обычно
      event.preventDefault();
      if (busyRef.current) return;
      busyRef.current = true;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Активация с клавиатуры приходит с clientX/Y = 0 — раскрываем от центра экрана
      const keyboard = event.detail === 0;
      const originX = keyboard ? vw / 2 : event.clientX;
      const originY = keyboard ? vh / 2 : event.clientY;
      const originCol = (originX / vw) * COLS;
      const originRow = (originY / vh) * ROWS;
      const delays = Array.from({ length: COLS * ROWS }, (_, i) =>
        delayFor(i % COLS, Math.floor(i / COLS), originCol, originRow),
      );

      setCover({ id: Date.now(), delays });

      try {
        sessionStorage.setItem(NAV_KEY, JSON.stringify({ to: url.pathname + url.search, ts: Date.now() }));
      } catch {
        /* без sessionStorage прибытие просто откроется без плиток */
      }

      timerRef.current = window.setTimeout(() => {
        window.location.href = url.href;
      }, COVER_MS);
    };

    // Уходя со страницы (в т.ч. в bfcache), прячем оверлей, чтобы при возврате «назад» не было залипших плиток
    const reset = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      busyRef.current = false;
      setCover(null);
    };
    const onPageHide = () => reset();

    document.addEventListener("click", onClick);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pagehide", onPageHide);
      if (arriveTimer !== null) window.clearTimeout(arriveTimer);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div aria-hidden="true" className={`tile-overlay${cover ? " is-cover" : ""}`}>
      {Array.from({ length: COLS * ROWS }, (_, i) => (
        <div
          // При каждом клике плитки перемонтируются, чтобы CSS-анимация началась заново
          key={cover ? `${cover.id}-${i}` : i}
          className="tile"
          style={
            {
              "--tile-delay": `${cover ? cover.delays[i] : centerDelays[i]}s`,
              "--tile-delay-arrive": `${centerDelays[i]}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
