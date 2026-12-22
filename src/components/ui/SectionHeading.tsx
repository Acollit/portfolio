interface SectionHeadingProps {
  index: string;
  label: string;
  title?: string;
  description?: string;
}

/** Заголовок секции: номер, метка капсом, опциональные заголовок и описание. Появляется при скролле (data-reveal). */
export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 sm:mb-16" data-reveal>
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.2em] text-accent">{index}</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{label}</span>
      </div>
      {title && (
        <h2 className="mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      )}
      {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
