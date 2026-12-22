import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TileLink } from "@/components/fx/TileLink";
import { IconArrowLeft, IconArrowUpRight, IconGithub } from "@/components/ui/icons";
import { getProjectBySlug, projects, statusLabels, statusStyles } from "@/data/projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, projectJsonLd, socialMetadata } from "@/lib/seo";
import { btnGhost, btnPrimary } from "@/lib/ui";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Страницы кейсов собираются только для готовых проектов (статус "ready" с заполненным caseStudy)
export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter((project) => project.status === "ready" && project.caseStudy)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}/` },
    ...socialMetadata({
      title: project.title,
      description: project.tagline,
      path: `/projects/${project.slug}/`,
      type: "article",
    }),
  };
}

export default async function ProjectCasePage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.caseStudy) notFound();

  const { caseStudy, links } = project;
  const hasLinks = Boolean(links?.demo || links?.code);

  return (
    <>
      {/* Микроразметка страницы кейса: хлебные крошки и проект как CreativeWork */}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", path: "/" },
          { name: "Проекты", path: "/projects/" },
          { name: project.title, path: `/projects/${project.slug}/` },
        ])}
      />
      <JsonLd data={projectJsonLd(project)} />
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          {/* TileLink: возврат к списку проектов клиентским переходом с tile-анимацией, без перезагрузки */}
          <TileLink
            href="/projects/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:text-ink"
          >
            <IconArrowLeft className="size-4" />
            Все проекты
          </TileLink>

          <header className="mt-10 border-b border-line pb-12 sm:mt-14 sm:pb-16">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-dim">
              <span className="text-accent">{project.index}</span>
              <span className="h-px w-6 bg-line" aria-hidden="true" />
              <span>{project.kind}</span>
              <span
                className={`rounded-full border px-2.5 py-1 text-[0.65rem] tracking-[0.14em] ${statusStyles[project.status]}`}
              >
                {statusLabels[project.status]}
              </span>
            </div>

            <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.tagline}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {links?.demo && (
                <a href={links.demo} target="_blank" rel="noreferrer" className={btnPrimary}>
                  Открыть демо
                  <IconArrowUpRight className="size-4" />
                </a>
              )}
              {links?.code && (
                <a href={links.code} target="_blank" rel="noreferrer" className={btnGhost}>
                  <IconGithub className="size-4" />
                  Исходный код
                </a>
              )}
              {!hasLinks && (
                <p className="text-sm text-dim">Ссылки на демо и репозиторий появятся после публикации.</p>
              )}
            </div>
          </header>

          <div className="grid gap-12 py-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-7">
              <section>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Задача</h2>
                <p className="mt-4 text-base leading-relaxed text-ink/90 sm:text-lg">{caseStudy.problem}</p>
              </section>
              <section>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Решение</h2>
                <p className="mt-4 text-base leading-relaxed text-ink/90 sm:text-lg">{caseStudy.solution}</p>
              </section>
              {caseStudy.result && (
                <section>
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Результат</h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/90 sm:text-lg">{caseStudy.result}</p>
                </section>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Что демонстрирует</h2>
                <ul className="mt-5 space-y-3.5">
                  {caseStudy.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Стек</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line bg-bg/70 px-3 py-1.5 text-xs text-ink/90"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="border-t border-line pt-8">
            <TileLink href="/projects/" className={btnGhost}>
              <IconArrowLeft className="size-4" />
              Вернуться к проектам
            </TileLink>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
