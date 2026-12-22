import type { CSSProperties } from "react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

/*
 * Секция «Стек»: три колонки — Frontend, Качество, Инструменты.
 * Колонки появляются при скролле с задержкой друг за другом, а акцентные точки
 * перед навыками «высыпаются» каскадом (см. .skill-dot в globals.css).
 */
export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Стек"
          title="Чем работаю"
          description="Список растёт вместе с проектами: здесь только то, что готов подтвердить кодом и объяснить на собеседовании."
        />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <div
              key={group.title}
              data-reveal
              className="bg-bg p-6 sm:p-8"
              style={{ "--reveal-delay": `${groupIndex * 110}ms` } as CSSProperties}
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{group.title}</h3>
              <ul className="mt-6 space-y-3.5">
                {group.items.map((item, itemIndex) => (
                  <li key={item.name} className="flex gap-3 text-sm leading-relaxed">
                    <span
                      className="skill-dot mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      style={{ "--dot-delay": `${240 + itemIndex * 55}ms` } as CSSProperties}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="text-ink">{item.name}</span>
                      {item.note && <span className="text-dim"> — {item.note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
