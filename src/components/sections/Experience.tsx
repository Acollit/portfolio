import type { CSSProperties } from "react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MoreLink } from "@/components/ui/MoreLink";

interface ExperienceProps {
  /** preview — компактный список мест работы для главной, page — полные карточки с задачами и стеком */
  variant?: "preview" | "page";
}

/*
 * Секция «Опыт»: места работы из резюме. В краткой версии — компания, роль, период и одна строка
 * о зоне ответственности; на странице /experience/ — задачи, стек и подсветка результатов.
 * Каждая запись появляется при скролле с задержкой друг за другом (data-reveal).
 */
export function Experience({ variant = "preview" }: ExperienceProps) {
  const isPage = variant === "page";

  return (
    <section id="experience" className={isPage ? "py-16 sm:py-24" : "border-t border-line py-20 sm:py-28"}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as={isPage ? "h1" : "h2"}
          index="02"
          label="Опыт"
          title={isPage ? "Опыт работы" : "Где и что делал"}
          description={
            isPage
              ? "3 года 5 месяцев коммерческой практики: агентство и фриланс. Задачи и стек — как в резюме, без придуманных метрик."
              : "3 года 5 месяцев коммерческой практики: агентство и фриланс."
          }
        />

        {isPage ? (
          <ol className="grid gap-4">
            {experience.map((item, index) => (
              <li
                key={`${item.company}-${item.period}`}
                data-reveal
                style={{ "--reveal-delay": `${index * 110}ms` } as CSSProperties}
                className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{item.company}</h3>
                    <p className="mt-1.5 text-sm font-medium text-accent">{item.role}</p>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">{item.period}</p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-dim">{item.duration}</p>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-base leading-relaxed text-ink/90">{item.summary}</p>

                    <ul className="mt-5 space-y-3">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Стек: ${item.company}`}>
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line bg-bg/60 px-3 py-1.5 text-xs text-ink/90"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <>
            <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {experience.map((item, index) => (
                <li
                  key={`${item.company}-${item.period}`}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
                  className="bg-bg/70 px-6 py-6 sm:px-8"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{item.company}</h3>
                      <span className="text-sm font-medium text-accent">{item.role}</span>
                    </div>
                    <p className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      {item.period} · {item.duration}
                    </p>
                  </div>
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">{item.summary}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <MoreLink href="/experience/">Подробнее об опыте</MoreLink>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
