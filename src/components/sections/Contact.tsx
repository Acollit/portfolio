import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { IconArrowUpRight } from "@/components/ui/icons";
import { btnGhost, btnPrimary } from "@/lib/ui";
import { MoreLink } from "@/components/ui/MoreLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Channel {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

interface ContactProps {
  /** preview — CTA-карточка на главной, page — все каналы связи на /contacts/ */
  variant?: "preview" | "page";
}

/** Секция «Контакты»: на главной — краткий призыв к действию, на /contacts/ — почта, резюме и условия работы. */
export function Contact({ variant = "preview" }: ContactProps) {
  if (variant === "page") {
    const channels: Channel[] = [{ label: "Почта", value: profile.email, href: `mailto:${profile.email}` }];

    if (profile.resumeUrl) {
      channels.push({ label: "Резюме", value: "Открыть на hh.ru", href: profile.resumeUrl, external: true });
    }
    if (profile.github) {
      channels.push({
        label: "GitHub",
        value: profile.github.replace(/^https?:\/\//, ""),
        href: profile.github,
        external: true,
      });
    }
    if (profile.telegram) {
      channels.push({ label: "Telegram", value: profile.telegram.replace(/^https?:\/\/(t\.me\/)?/, "@"), href: profile.telegram, external: true });
    }

    channels.push(
      { label: "Формат работы", value: profile.workFormat },
      { label: "Занятость", value: profile.employment },
      { label: "Город", value: profile.city },
    );

    return (
      <section id="contact" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            index="05"
            label="Контакты"
            title="Есть вакансия или задача? Давайте обсудим."
            description={`${profile.availability}. Напишите на почту — отвечу, расскажу подробнее о проектах и пришлю резюме.`}
          />

          <dl
            data-reveal
            className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
          >
            {channels.map((channel) => (
              <div key={channel.label} className="bg-bg/70 p-6">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-dim">{channel.label}</dt>
                <dd className="mt-2 break-words text-base text-ink">
                  {channel.href ? (
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    channel.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div
            data-reveal
            className="mt-8 flex flex-wrap gap-3"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            <a href={`mailto:${profile.email}`} className={btnPrimary}>
              Написать на почту
              <IconArrowUpRight className="size-4" />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className={btnGhost}>
                Открыть резюме
              </a>
            )}
          </div>
        </div>
      </section>
    );
  }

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

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className={btnPrimary}>
                Написать на почту
                <IconArrowUpRight className="size-4" />
              </a>
              <MoreLink href="/contacts/">Все контакты</MoreLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
