import type { CSSProperties } from "react";
import { education, experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

/*
 * Секция «Опыт»: места работы из резюме — компания, роль, период, задачи и стек.
 * Каждая запись появляется при скролле с задержкой друг за другом (data-reveal).
 */
export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Опыт"
          title="Где и что делал"
          description="3 года 5 месяцев коммерческой практики: агентство и фриланс. Ниже — реальные задачи из резюме, без придуманных метрик."
        />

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

        <div
          data-reveal
          className="mt-4 flex flex-col gap-1 rounded-2xl border border-line bg-surface/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"
        >
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-dim">Образование</p>
            <p className="mt-1.5 text-sm text-ink">{education[0].institution}</p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            {education[0].degree} · {education[0].year} · {education[0].location}
          </p>
        </div>
      </div>
    </section>
  );
}
