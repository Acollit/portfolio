import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Секция «Обо мне»: пара абзацев и три принципа работы. */
export function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading index="03" label="Обо мне" title="Коротко о подходе" />
        </div>

        <div className="lg:col-span-7" data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {profile.principles.map((principle, index) => (
              <li key={principle.title} className="bg-bg p-5">
                <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-base font-medium text-ink">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{principle.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
