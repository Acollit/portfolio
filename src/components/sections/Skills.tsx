import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Секция «Стек»: три колонки — Frontend, Качество, Инструменты. */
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
          {skillGroups.map((group) => (
            <div key={group.title} className="bg-bg p-6 sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{group.title}</h3>
              <ul className="mt-6 space-y-3.5">
                {group.items.map((item) => (
                  <li key={item.name} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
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
