import { profile } from "@/data/profile";
import { IconArrowUpRight, IconGithub, IconTelegram } from "@/components/ui/icons";
import { btnPrimary } from "@/lib/ui";

/** Секция «Контакты»: призыв к действию, почта и соцсети (если заполнены в profile.ts). */
export function Contact() {
  const socials: { label: string; href: string; icon: typeof IconGithub }[] = [];
  if (profile.github) socials.push({ label: "GitHub", href: profile.github, icon: IconGithub });
  if (profile.telegram) socials.push({ label: "Telegram", href: profile.telegram, icon: IconTelegram });

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 px-6 py-12 sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full bg-accent/10 blur-3xl"
          />

          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">05 — Контакты</p>
            <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Есть вакансия или задача? Давайте обсудим.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              {profile.availability}. Напишите на почту — отвечу, расскажу подробнее о проектах и пришлю резюме.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={`mailto:${profile.email}`} className={btnPrimary}>
                Написать на почту
                <IconArrowUpRight className="size-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-sm text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-ink"
              >
                {profile.email}
              </a>
            </div>

            {socials.length > 0 && (
              <ul className="mt-10 flex flex-wrap gap-3">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-4 py-2 text-sm text-ink transition-colors duration-200 hover:border-line-strong"
                    >
                      <Icon className="size-4 text-muted" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
