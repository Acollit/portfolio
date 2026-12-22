"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

/*
 * Tile-переход между страницами без перезагрузки документа:
 *  - экран закрывается сеткой 12×8 лаймовых плиток от точки клика (задержка ∝ расстоянию);
 *  - через COVER_MS роутер Next.js подменяет страницу на клиенте (router.push);
 *  - когда pathname сменился, плитки схлопываются от центра и открывают новую страницу.
 *
 * Переход запускает TileLink (см. TileLink.tsx). Якоря на текущей странице, внешние
 * ссылки и prefers-reduced-motion идут обычным клиентским переходом без плиток.
 */

const COLS = 12;
const ROWS = 8;
/** Задержка на плитку, секунд на единицу расстояния в клетках */
const STAGGER = 0.03;
/** Сколько ждём, прежде чем попросить роутер сменить страницу (плитки успевают закрыть экран) */
const COVER_MS = 860;
/** Сколько живёт анимация прибытия (макс. задержка + длительность) */
const ARRIVE_MS = 900;
/** Страховка: если маршрут не сменился, открываем экран обратно */
const NAV_FALLBACK_MS = 2500;

function delayFor(col: number, row: number, originCol: number, originRow: number) {
  return Math.hypot(col - originCol, row - originRow) * STAGGER;
}

const centerDelays = Array.from({ length: COLS * ROWS }, (_, i) =>
  delayFor(i % COLS, Math.floor(i / COLS), (COLS - 1) / 2, (ROWS - 1) / 2),
);

type OverlayState =
  | { phase: "idle" }
  | { phase: "cover"; id: number; delays: number[] }
  | { phase: "arrive"; id: number };

/** Запустить tile-переход на внутренний маршрут из точки (originX, originY) */
type TileNavigate = (href: string, originX: number, originY: number) => void;

const TileTransitionContext = createContext<TileNavigate | null>(null);

export function useTileTransition(): TileNavigate {
  const navigate = useContext(TileTransitionContext);
  if (!navigate) throw new Error("useTileTransition должен использоваться внутри <TileTransition>");
  return navigate;
}

export function TileTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [overlay, setOverlay] = useState<OverlayState>({ phase: "idle" });

  const busyRef = useRef(false);
  const pendingRef = useRef<string | null>(null);
  const coverTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const arriveTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (coverTimerRef.current !== null) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (arriveTimerRef.current !== null) {
      window.clearTimeout(arriveTimerRef.current);
      arriveTimerRef.current = null;
    }
  }, []);

  /** Открыть экран: плитки схлопываются от центра, затем оверлей прячется */
  const startArrive = useCallback(() => {
    pendingRef.current = null;
    if (coverTimerRef.current !== null) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (arriveTimerRef.current !== null) window.clearTimeout(arriveTimerRef.current);

    setOverlay({ phase: "arrive", id: Date.now() });
    arriveTimerRef.current = window.setTimeout(() => {
      arriveTimerRef.current = null;
      busyRef.current = false;
      setOverlay({ phase: "idle" });
    }, ARRIVE_MS);
  }, []);

  const navigate = useCallback<TileNavigate>(
    (href, originX, originY) => {
      const url = new URL(href, window.location.href);
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const samePage = url.pathname === window.location.pathname && url.search === window.location.search;

      // Без анимации, на внешний адрес или якорь текущей страницы — обычный клиентский переход
      if (reducedMotion || url.origin !== window.location.origin || samePage) {
        router.push(href);
        return;
      }
      if (busyRef.current) return;

      busyRef.current = true;
      pendingRef.current = url.pathname;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const originCol = (originX / vw) * COLS;
      const originRow = (originY / vh) * ROWS;
      const delays = Array.from({ length: COLS * ROWS }, (_, i) =>
        delayFor(i % COLS, Math.floor(i / COLS), originCol, originRow),
      );

      setOverlay({ phase: "cover", id: Date.now(), delays });

      coverTimerRef.current = window.setTimeout(() => {
        coverTimerRef.current = null;
        router.push(href);
        fallbackTimerRef.current = window.setTimeout(() => {
          fallbackTimerRef.current = null;
          startArrive();
        }, NAV_FALLBACK_MS);
      }, COVER_MS);
    },
    [router, startArrive],
  );

  // Маршрут сменился — открываем экран. rAF даёт новой странице отрисоваться под плитками.
  useEffect(() => {
    if (pendingRef.current === null || pendingRef.current !== pathname) return;
    const raf = requestAnimationFrame(() => {
      if (pendingRef.current !== pathname) return;
      startArrive();
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, startArrive]);

  // Уход со страницы (например, в bfcache) или размонтирование: сбрасываем незавершённый переход
  useEffect(() => {
    const reset = () => {
      pendingRef.current = null;
      busyRef.current = false;
      clearTimers();
    };
    const onPageHide = () => {
      reset();
      setOverlay({ phase: "idle" });
    };
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      reset();
    };
  }, [clearTimers]);

  const overlayId = overlay.phase === "idle" ? 0 : overlay.id;
  const overlayClass =
    overlay.phase === "cover" ? " is-cover" : overlay.phase === "arrive" ? " is-arrive" : "";

  return (
    <TileTransitionContext.Provider value={navigate}>
      {children}
      <div aria-hidden="true" className={`tile-overlay${overlayClass}`}>
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <div
            // Ключ включает фазу и id: при каждом переходе плитки перемонтируются и CSS-анимация стартует заново
            key={`${overlay.phase}-${overlayId}-${i}`}
            className="tile"
            style={
              {
                "--tile-delay": `${overlay.phase === "cover" ? overlay.delays[i] : centerDelays[i]}s`,
                "--tile-delay-arrive": `${centerDelays[i]}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </TileTransitionContext.Provider>
  );
}
