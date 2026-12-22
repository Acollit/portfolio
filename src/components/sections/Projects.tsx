import { projects, statusLabels, statusStyles, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowUpRight } from "@/components/ui/icons";

const cardBase =
  "grid gap-6 rounded-2xl border border-line bg-surface/60 p-6 transition-[border-color,background-color,transform] duration-300 ease-out-soft sm:p-8 lg:grid-cols-12";

function ProjectCardBody({ project }: { project: Project }) {
  return (
    <>
      <div className="lg:col-span-4">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-dim">
          <span>{project.index}</span>
          <span className="h-px w-6 bg-line" aria-hidden="true" />
          <span>{project.kind}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{project.title}</h3>
        <span
          className={`mt-4 inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] ${statusStyles[project.status]}`}
        >
          {statusLabels[project.status]}
        </span>
      </div>

      <div className="lg:col-span-7">
        <p className="text-base leading-relaxed text-muted">{project.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Стек проекта">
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

      <div className="hidden lg:col-span-1 lg:flex lg:items-start lg:justify-end">
        {project.status === "ready" && (
          <span className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <IconArrowUpRight className="size-5" />
          </span>
        )}
      </div>
    </>
  );
}

/** Секция «Проекты»: готовые проекты ведут на страницу кейса, запланированные показаны без ссылки. */
export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="Проекты"
          title="Работы, которые можно открыть и проверить"
          description="Проекты подобраны так, чтобы вместе закрыть SPA и SSR: статический сайт, который вы сейчас видите, панель управления на React и сервис поиска вакансий на Next.js. Запланированные работы появятся здесь по мере готовности."
        />

        <ol className="grid gap-4">
          {projects.map((project) => (
            <li key={project.slug}>
              {project.status === "ready" ? (
                // Обычный <a>, а не next/link: при статическом экспорте prefetch динамического
                // маршрута /projects/[slug] запрашивает несуществующие RSC-сегменты и даёт 404.
                // Полная загрузка статической страницы надёжнее и не создаёт ошибок в консоли.
                <a
                  href={`/projects/${project.slug}/`}
                  className={`${cardBase} group hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface`}
                >
                  <ProjectCardBody project={project} />
                </a>
              ) : (
                <article className={cardBase}>
                  <ProjectCardBody project={project} />
                </article>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
