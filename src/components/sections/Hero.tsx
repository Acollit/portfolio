import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { IconArrowUpRight } from "@/components/ui/icons";
import { TileLink } from "@/components/fx/TileLink";
import { btnGhost, btnPrimary } from "@/lib/ui";

/** Первый экран: статус, крупный заголовок, описание, кнопки и краткие факты. */
export function Hero() {
  const { hero } = profile;

  return (
    <section className="relative" aria-labelledby="hero-title">
      {/* Фон из точек рисует DotMatrix (canvas, z-0) — секция остаётся прозрачной, чтобы он был виден */}
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-5 pb-10 pt-14 sm:px-8 sm:pt-20 lg:pt-24">
        <div>
          <div
            className="animate-rise flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-muted"
            style={{ animationDelay: "420ms" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-ink backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {profile.availability}
            </span>
            <span>{hero.lead}</span>
            <span className="text-dim">{hero.stack}</span>
          </div>

          {/*
           * Строки заголовка выезжают из-под маски (overflow: hidden) с задержкой друг за другом.
           * Пока идёт интро, строки стоят внизу и ждут (html[data-intro="pending"] в globals.css).
           */}
          <h1
            id="hero-title"
            className="mt-8 text-[clamp(2.6rem,7.4vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:mt-10"
          >
            {hero.title.map((line, index) => (
              <span key={line.text} className="hero-line">
                <span
                  className="hero-line-inner"
                  style={{ "--line-delay": `${120 + index * 120}ms` } as CSSProperties}
                >
                  {line.accent ? (
                    <em className="font-serif font-medium italic text-accent">{line.text}</em>
                  ) : (
                    line.text
                  )}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p
            className="animate-rise max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:col-span-6"
            style={{ animationDelay: "680ms" }}
          >
            {hero.description}
          </p>

          <div
            className="animate-rise flex flex-wrap gap-3 lg:col-span-6 lg:justify-end"
            style={{ animationDelay: "760ms" }}
          >
            <TileLink href="/projects/" className={btnPrimary}>
              Смотреть проекты
              <IconArrowUpRight className="size-4" />
            </TileLink>
            {profile.telegram && (
              <a href={profile.telegram} target="_blank" rel="noreferrer" className={btnGhost}>
                Написать мне
              </a>
            )}
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className={btnGhost}>
                Открыть резюме
              </a>
            )}
          </div>
        </div>

        <dl
          className="animate-rise mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3"
          style={{ animationDelay: "840ms" }}
        >
          {hero.facts.map((fact) => (
            <div key={fact.label} className="bg-bg/85 px-5 py-4 backdrop-blur-sm">
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-dim">{fact.label}</dt>
              <dd className="mt-1.5 text-sm text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
