"use client";

import { useEffect, useRef } from "react";

/*
 * Точечная матрица в духе референса Dot Matrix:
 *  - интро один раз за сессию: колонки → волна от центра → слово «Front-end» из точек (≈3,2 с),
 *  - после интро — спокойный фон, который «дышит» и отзывается на курсор рябью,
 *  - при prefers-reduced-motion интро пропускается, рисуется статичная сетка.
 *
 * Canvas лежит под контентом (z-0), оверлей с процентами — над ним (z-60).
 * Видимостью управляет атрибут data-intro на <html>, который до первой отрисовки
 * ставит inline-скрипт из layout.tsx (чтобы не было вспышки контента).
 */

const GRID = 28;
const WORD = "Front-end";
const INTRO_SECONDS = 3.2;
const PROGRESS_SECONDS = 2.9;
const FADE_SECONDS = 0.9;
const SEEN_KEY = "intro-seen";
const REPLAY_EVENT = "intro:replay";

function hexToRgbTriplet(hex: string, fallback: string): string {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return fallback;
  const value = Number.parseInt(match[1], 16);
  return `${(value >> 16) & 255},${(value >> 8) & 255},${value & 255}`;
}

function phaseLabel(progress: number): string {
  if (progress < 30) return "Проявляем колонки";
  if (progress < 70) return "Волна";
  if (progress < 100) return "Собираем слово";
  return "Готово";
}

export function DotMatrix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const g = canvas?.getContext("2d");
    const root = document.documentElement;
    if (!canvas || !overlay || !g) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styles = getComputedStyle(root);
    const inkFill = `rgb(${hexToRgbTriplet(styles.getPropertyValue("--color-ink"), "242,240,233")})`;
    const accentFill = `rgb(${hexToRgbTriplet(styles.getPropertyValue("--color-accent"), "201,242,94")})`;

    let width = 0;
    let height = 0;
    let mask: Uint8ClampedArray | null = null;
    let raf = 0;
    let intro = false;
    let introFinished = false;
    let introGen = 0;
    let t0 = 0;
    let mouseX = -9999;
    let mouseY = -9999;
    let lastPercent = -1;
    let lastLabel = "";

    const readSeen = () => {
      try {
        return Boolean(sessionStorage.getItem(SEEN_KEY));
      } catch {
        return false;
      }
    };
    const markSeen = () => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* приватный режим — интро просто сыграет ещё раз */
      }
    };

    /** Растровый «трафарет» слова: alpha-канал подсказывает, какие точки увеличивать */
    const buildMask = () => {
      if (!width || !height) return;
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.fillStyle = "#000";
      o.font = `700 ${Math.min(width * 0.165, 220)}px "Manrope", ui-sans-serif, system-ui, sans-serif`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillText(WORD, width / 2, height / 2);
      mask = o.getImageData(0, 0, width, height).data;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMask();
    };

    const inMask = (x: number, y: number) => {
      if (!mask) return false;
      return mask[((y | 0) * width + (x | 0)) * 4 + 3] > 128;
    };

    const dot = (x: number, y: number, radius: number, alpha: number, fill: string) => {
      g.globalAlpha = Math.max(0, Math.min(1, alpha));
      g.fillStyle = fill;
      g.beginPath();
      g.arc(x, y, Math.max(0.5, radius), 0, Math.PI * 2);
      g.fill();
    };

    /** Спокойный фон: лёгкая волна + рябь под курсором */
    const drawAmbient = (time: number, scrollY: number) => {
      g.clearRect(0, 0, width, height);
      for (let x = 14; x < width; x += GRID) {
        for (let y = 14; y < height; y += GRID) {
          let radius = 1.25;
          let alpha = 0.14;
          let fill = inkFill;
          if (!reducedMotion) {
            radius += Math.sin((x + y) / 90 + scrollY / 220 + time * 0.6) * 0.35;
            const dm = Math.hypot(x - mouseX, y - mouseY);
            const wm = Math.max(0, 1 - dm / 150);
            if (wm > 0) {
              radius += wm * 3 + Math.sin(dm / 16 - time * 7) * wm * 1.4;
              alpha = Math.min(1, alpha + wm * 0.6);
              fill = accentFill;
            }
          }
          dot(x, y, radius, alpha, fill);
        }
      }
      g.globalAlpha = 1;
    };

    /** Интро: p 0–30 — колонки слева направо, 30–70 — кольцо от центра, 70–100 — слово */
    const drawIntro = (T: number, time: number, scrollY: number) => {
      const done = T > INTRO_SECONDS;
      const p = done ? 100 : Math.min(100, (T / PROGRESS_SECONDS) * 100);
      const fade = done ? Math.max(0, 1 - (T - INTRO_SECONDS) / FADE_SECONDS) : 1;
      const ringRadius = ((p - 30) / 40) * (Math.hypot(width, height) / 1.4);
      const reveal = Math.min(1, Math.max(0, (p - 70) / 30));

      g.clearRect(0, 0, width, height);

      for (let x = 14; x < width; x += GRID) {
        for (let y = 14; y < height; y += GRID) {
          if (p < 30 && x > (width * p) / 30) continue;

          let radius = 1.3;
          let alpha = done ? 0.14 : 0.3;
          let fill = inkFill;

          radius += Math.sin((x + y) / 90 + scrollY / 220 + time * 0.6) * 0.35;

          if (!done) {
            const d = Math.hypot(x - width / 2, y - height / 2);
            if (p >= 30 && p < 70) {
              const w = Math.exp(-(((d - ringRadius) / 80) ** 2));
              radius += w * 3.2;
              alpha += w * 0.6;
              if (w > 0.3) fill = accentFill;
            }
          }

          // Рябь под курсором включается на финальном отрезке интро и живёт дальше в фоне
          const dm = Math.hypot(x - mouseX, y - mouseY);
          const wm = T > INTRO_SECONDS - 0.3 ? Math.max(0, 1 - dm / 150) : 0;
          if (wm > 0) {
            radius += wm * 3 + Math.sin(dm / 16 - time * 7) * wm * 1.4;
            alpha = Math.min(1, alpha + wm * 0.6);
            fill = accentFill;
          }

          if (mask && p >= 70 && fade > 0) {
            if (inMask(x, y)) {
              radius += 2.6 * reveal * fade;
              if (!done) alpha = Math.max(alpha, (0.3 + 0.7 * reveal) * fade);
            } else if (!done) {
              alpha *= 1 - reveal * 0.7;
            }
          }

          dot(x, y, radius, alpha, fill);
        }
      }
      g.globalAlpha = 1;
    };

    const updateOverlay = (progress: number, done: boolean) => {
      const rounded = done ? 100 : Math.round(progress);
      if (rounded !== lastPercent && percentRef.current) {
        percentRef.current.textContent = String(rounded);
        lastPercent = rounded;
      }
      const label = phaseLabel(done ? 100 : progress);
      if (label !== lastLabel && labelRef.current) {
        labelRef.current.textContent = label;
        lastLabel = label;
      }
    };

    const finishIntro = () => {
      if (introFinished) return;
      introFinished = true;
      markSeen();
      root.dataset.intro = "done";
      overlay.setAttribute("aria-hidden", "true");
      overlay.inert = true;
    };

    const startIntro = () => {
      const gen = ++introGen;
      intro = true;
      introFinished = false;
      t0 = performance.now();
      root.dataset.intro = "pending";
      overlay.removeAttribute("aria-hidden");
      overlay.inert = false;
      lastPercent = -1;
      lastLabel = "";
      // Страховка: если вкладка была скрыта или rAF «заснул», интро всё равно завершится
      window.setTimeout(() => {
        if (gen === introGen && intro && !introFinished) finishIntro();
      }, (INTRO_SECONDS + FADE_SECONDS + 1.2) * 1000);
    };

    skipRef.current = () => {
      // «Пропустить»: сдвигаем старт интро в прошлое — следующий кадр завершит его и запустит фейд
      if (intro) t0 = performance.now() - INTRO_SECONDS * 1000;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const time = now / 1000;
      const scrollY = window.scrollY;
      if (intro) {
        const T = (now - t0) / 1000;
        const done = T > INTRO_SECONDS;
        updateOverlay(done ? 100 : Math.min(100, (T / PROGRESS_SECONDS) * 100), done);
        drawIntro(T, time, scrollY);
        if (done) finishIntro();
        if (T > INTRO_SECONDS + FADE_SECONDS + 0.1) intro = false;
      } else {
        drawAmbient(time, scrollY);
      }
    };

    resize();

    if (reducedMotion) {
      // Без движения: статичная сетка точек, без rAF и без интро
      root.dataset.intro = "done";
      overlay.setAttribute("aria-hidden", "true");
      overlay.inert = true;
      drawAmbient(0, 0);
      const onResizeStatic = () => {
        resize();
        drawAmbient(0, 0);
      };
      window.addEventListener("resize", onResizeStatic);
      document.fonts?.ready.then(() => drawAmbient(0, 0));
      return () => window.removeEventListener("resize", onResizeStatic);
    }

    if (readSeen()) {
      // Интро уже было в этой сессии — сразу спокойный фон
      intro = false;
      introFinished = true;
      root.dataset.intro = "done";
      overlay.setAttribute("aria-hidden", "true");
      overlay.inert = true;
    } else {
      startIntro();
    }

    raf = requestAnimationFrame(frame);

    const onResize = () => resize();
    const onPointerMove = (event: PointerEvent) => {
      // На тач-экранах рябь от пальца не нужна: иначе лаймовое пятно «залипает» после касания
      if (event.pointerType === "touch") return;
      mouseX = event.clientX;
      mouseY = event.clientY;
    };
    const onPointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };
    const onReplay = () => {
      try {
        sessionStorage.removeItem(SEEN_KEY);
      } catch {
        /* ignore */
      }
      window.scrollTo(0, 0);
      startIntro();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener(REPLAY_EVENT, onReplay);
    // Шрифт может догрузиться после первого кадра — перестраиваем трафарет слова
    document.fonts?.ready.then(() => buildMask());

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener(REPLAY_EVENT, onReplay);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />

      <div
        ref={overlayRef}
        aria-hidden="true"
        className="intro-overlay"
        /* До гидратации оверлей виден, если inline-скрипт поставил data-intro="pending"; после — скрыт */
      >
        <span
          ref={labelRef}
          className="absolute left-[clamp(1.25rem,5vw,5rem)] top-[clamp(1.5rem,4vh,2.5rem)] font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent"
        >
          Проявляем колонки
        </span>

        <div className="absolute bottom-[clamp(1.5rem,5vh,2.5rem)] left-[clamp(1.25rem,5vw,5rem)] flex items-baseline gap-2">
          <span
            ref={percentRef}
            className="font-mono text-[clamp(4rem,11vw,9rem)] font-semibold leading-none tracking-[-0.06em] text-ink tabular-nums"
          >
            0
          </span>
          <span className="font-mono text-2xl text-accent sm:text-3xl">%</span>
        </div>

        <button
          type="button"
          onClick={() => skipRef.current()}
          className="pointer-events-auto absolute right-[clamp(1.25rem,5vw,5rem)] top-[clamp(1.25rem,4vh,2rem)] inline-flex items-center rounded-full border border-line-strong bg-bg/70 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          Пропустить
        </button>
      </div>
    </>
  );
}
