import type { CSSProperties } from "react";
import {
  projects,
  projectCategories,
  statusLabels,
  statusStyles,
  type Project,
} from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MoreLink } from "@/components/ui/MoreLink";
import { TileLink } from "@/components/fx/TileLink";
import { IconArrowUpRight, IconGithub } from "@/components/ui/icons";

/*
 * Карточка проекта — интерактивная строка в духе референса: при наведении она инвертируется
 * (тёмная → лаймовая), заголовок сдвигается вправо, а круг со стрелкой вытягивается в пилюлю
 * «Смотреть кейс» / «Открыть сайт». Всё это — group-hover / group-focus-within на дочерних элементах.
 * group-focus-within (а не group-focus-visible) нужен карточкам-статьям со ссылками внутри:
 * при фокусе с клавиатуры на ссылке подсвечивается вся карточка.
 */
const card =
  "group relative flex flex-col gap-6 rounded-2xl border border-line bg-surface/60 p-6 text-ink transition-[background-color,border-color,color,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:border-accent sm:p-8 lg:flex-row lg:items-center lg:gap-8";

const plannedCard = "flex flex-col gap-6 rounded-2xl border border-line bg-surface/40 p-6 sm:p-8";

const pill =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-0 text-accent-ink transition-[width,background-color,color,padding] duration-500 ease-swift group-hover:w-44 group-hover:bg-accent-ink group-hover:px-5 group-hover:text-accent group-focus-within:w-44 group-focus-within:bg-accent-ink group-focus-within:px-5 group-focus-within:text-accent";

const pillLabel =
  "max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-[max-width,opacity] duration-500 ease-swift group-hover:max-w-32 group-hover:opacity-100 group-focus-within:max-w-32 group-focus-within:opacity-100";

/** Круглая кнопка-иконка «Исходный код на GitHub» для карточек с внешними ссылками */
const codeButton =
  "grid size-12 shrink-0 place-items-center rounded-full border border-line bg-bg/60 text-ink transition-colors duration-300 group-hover:border-accent-ink/30 group-hover:bg-accent-ink/10 group-hover:text-accent-ink";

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

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink transition-[transform,color] duration-500 ease-swift group-hover:translate-x-2.5 group-hover:text-accent-ink group-focus-within:translate-x-2.5 sm:text-3xl">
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

/** Внешние ссылки проекта без кейса: живой сайт (основная пилюля) и репозиторий на GitHub */
function ExternalActions({ project }: { project: Project }) {
  const { demo, code } = project.links ?? {};

  return (
    <div className="flex items-center justify-end gap-2 lg:shrink-0">
      {code && (
        <a
          href={code}
          target="_blank"
          rel="noreferrer"
          aria-label={`Исходный код проекта «${project.title}» на GitHub`}
          className={codeButton}
        >
          <IconGithub className="size-5" />
        </a>
      )}
      {demo && (
        <a href={demo} target="_blank" rel="noreferrer" className={pill}>
          <span className={pillLabel}>Открыть сайт</span>
          <IconArrowUpRight className="size-5 shrink-0" />
        </a>
      )}
    </div>
  );
}

/**
 * Карточка проекта:
 *  - ready + caseStudy — TileLink на страницу кейса (переход без перезагрузки);
 *  - ready без кейса — статья с прямыми ссылками на живой сайт и GitHub;
 *  - planned — некликабельная карточка со статусом.
 */
function ProjectCard({ project }: { project: Project }) {
  if (project.status === "ready") {
    if (project.caseStudy) {
      // prefetch отключён в TileLink: статический экспорт не умеет префетчить динамические slug-маршруты
      return (
        <TileLink href={`/projects/${project.slug}/`} className={card}>
          <ProjectInfo project={project} />
          <div className="flex items-center justify-end lg:shrink-0">
            <span className={pill}>
              <span className={pillLabel}>Смотреть кейс</span>
              <IconArrowUpRight className="size-5 shrink-0" />
            </span>
          </div>
        </TileLink>
      );
    }

    return (
      <article className={card}>
        <ProjectInfo project={project} />
        <ExternalActions project={project} />
      </article>
    );
  }

  return (
    <article className={plannedCard}>
      <ProjectInfo project={project} />
    </article>
  );
}

function renderList(list: Project[], keyPrefix = "") {
  return (
    <ol className="grid gap-4">
      {list.map((project, index) => (
        <li
          key={`${keyPrefix}${project.slug}`}
          data-reveal
          style={{ "--reveal-delay": `${Math.min(index, 6) * 70}ms` } as CSSProperties}
        >
          <ProjectCard project={project} />
        </li>
      ))}
    </ol>
  );
}

interface ProjectsProps {
  /** preview — избранные работы на главной, page — все проекты по группам на /projects/ */
  variant?: "preview" | "page";
}

/** Секция «Проекты»: на главной — избранное, на странице /projects/ — все работы по категориям. */
export function Projects({ variant = "preview" }: ProjectsProps) {
  const isPage = variant === "page";
  const featured = projects.filter((project) => project.featured);
  const groups = projectCategories
    .map((category) => ({
      ...category,
      items: projects.filter((project) => project.category === category.id),
    }))
    .filter((group) => group.items.length > 0);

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
              ? "Личные пет-проекты, коммерческие работы для клиентов и учебные лендинги. Готовые проекты открывают кейс или живой сайт, запланированные отмечены статусом."
              : "На главной — избранные работы: этот сайт, «Пульс» и несколько коммерческих проектов. Полный список — на странице «Все проекты»: личные, коммерческие и учебные работы."
          }
        />

        {isPage ? (
          <div className="space-y-14">
            {groups.map((group) => (
              <div key={group.id}>
                <div className="mb-6 flex items-center gap-4" data-reveal>
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{group.label}</h2>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                  <span className="font-mono text-xs text-dim">{String(group.items.length).padStart(2, "0")}</span>
                </div>
                {renderList(group.items, `${group.id}-`)}
              </div>
            ))}
          </div>
        ) : (
          <>
            {renderList(featured)}
            <div className="mt-8">
              <MoreLink href="/projects/">Все проекты · {projects.length}</MoreLink>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
