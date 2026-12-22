import type { CSSProperties } from "react";
import { projects, statusLabels, statusStyles, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MoreLink } from "@/components/ui/MoreLink";
import { TileLink } from "@/components/fx/TileLink";
import { IconArrowUpRight } from "@/components/ui/icons";

/*
 * Готовая карточка — интерактивная строка в духе референса: при наведении она инвертируется
 * (тёмная → лаймовая), заголовок сдвигается вправо, а круг со стрелкой вытягивается в пилюлю
 * «Смотреть кейс». Всё это — group-hover / group-focus-visible на дочерних элементах.
 */
const readyCard =
  "group relative flex flex-col gap-6 rounded-2xl border border-line bg-surface/60 p-6 text-ink transition-[background-color,border-color,color,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:border-accent sm:p-8 lg:flex-row lg:items-center lg:gap-8";

const plannedCard = "flex flex-col gap-6 rounded-2xl border border-line bg-surface/40 p-6 sm:p-8";

const pill =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-0 text-accent-ink transition-[width,background-color,color,padding] duration-500 ease-swift group-hover:w-44 group-hover:bg-accent-ink group-hover:px-5 group-hover:text-accent group-focus-visible:w-44 group-focus-visible:bg-accent-ink group-focus-visible:px-5 group-focus-visible:text-accent";

const pillLabel =
  "max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-[max-width,opacity] duration-500 ease-swift group-hover:max-w-32 group-hover:opacity-100 group-focus-visible:max-w-32 group-focus-visible:opacity-100";

function ProjectInfo({ project }: { project: Project }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-dim transition-colors duration-300 group-hover:text-accent-ink/65">
        <span>{project.index}</span>
        <span
          className="h-px w-6 bg-line transition-colors duration-300 group-hover:bg-accent-ink/30"
          aria-hidden="true"
        />
        <span>{project.kind}</span>
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[0.65rem] tracking-[0.14em] transition-colors duration-300 group-hover:border-accent-ink/25 group-hover:bg-accent-ink/10 group-hover:text-accent-ink ${statusStyles[project.status]}`}
        >
          {statusLabels[project.status]}
        </span>
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink transition-[transform,color] duration-500 ease-swift group-hover:translate-x-2.5 group-hover:text-accent-ink group-focus-visible:translate-x-2.5 sm:text-3xl">
        {project.title}
      </h3>

      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted transition-colors duration-300 group-hover:text-accent-ink/80">
        {project.tagline}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Стек проекта">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line bg-bg/60 px-3 py-1.5 text-xs text-ink/90 transition-colors duration-300 group-hover:border-accent-ink/20 group-hover:bg-accent-ink/5 group-hover:text-accent-ink"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ProjectsProps {
  /** preview — краткая версия для главной (только готовые работы + ссылка), page — полный список на /projects/ */
  variant?: "preview" | "page";
}

/** Секция «Проекты»: готовые проекты ведут на страницу кейса, запланированные показаны без ссылки. */
export function Projects({ variant = "preview" }: ProjectsProps) {
  const isPage = variant === "page";
  const list = isPage ? projects : projects.filter((project) => project.status === "ready");

  return (
    <section id="projects" className={isPage ? "py-16 sm:py-24" : "border-t border-line py-20 sm:py-28"}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as={isPage ? "h1" : "h2"}
          index="01"
          label="Проекты"
          title={isPage ? "Все проекты" : "Работы, которые можно открыть и проверить"}
          description={
            isPage
              ? "Готовые проекты открываются страницей кейса, запланированные отмечены статусом и появятся по мере готовности."
              : "Сейчас готов первый проект — сайт, который вы открыли. Дальше в планах панель управления заказами на React (SPA) и Job Board на Next.js (SSR)."
          }
        />

        <ol className="grid gap-4">
          {list.map((project, index) => (
            <li
              key={project.slug}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
            >
              {project.status === "ready" ? (
                // TileLink: клиентский переход без перезагрузки + tile-анимация; prefetch отключён,
                // чтобы статический экспорт не запрашивал несуществующие RSC-сегменты динамического маршрута
                <TileLink href={`/projects/${project.slug}/`} className={readyCard}>
                  <ProjectInfo project={project} />
                  <div className="flex items-center justify-end lg:shrink-0">
                    <span className={pill}>
                      <span className={pillLabel}>Смотреть кейс</span>
                      <IconArrowUpRight className="size-5 shrink-0" />
                    </span>
                  </div>
                </TileLink>
              ) : (
                <article className={plannedCard}>
                  <ProjectInfo project={project} />
                </article>
              )}
            </li>
          ))}
        </ol>

        {!isPage && (
          <div className="mt-8">
            <MoreLink href="/projects/">Все проекты · {projects.length}</MoreLink>
          </div>
        )}
      </div>
    </section>
  );
}
