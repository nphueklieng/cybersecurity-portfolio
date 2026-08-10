import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  index?: number;
  emphasis?: boolean;
};

export function ProjectCard({ project, index = 0, emphasis = false }: Props) {
  return (
    <article
      className={[
        "surface group rounded-xl p-5 transition-[border-color,background] duration-300 hover:border-[var(--color-accent-dim)] hover:bg-[var(--color-bg-soft)] sm:p-6 animate-rise",
        emphasis ? "md:min-h-[280px]" : "",
      ].join(" ")}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--color-accent)] uppercase">
            {project.label}
          </p>
          <h3
            className={[
              "font-display mt-2 font-bold text-[var(--color-ink)]",
              emphasis ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
            ].join(" ")}
          >
            <Link
              to={`/work/${project.id}`}
              className="no-underline transition-colors group-hover:text-[var(--color-accent)]"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{project.subtitle}</p>
        </div>
        <p className="font-mono shrink-0 text-xs text-[var(--color-faint)]">{project.year}</p>
      </div>

      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--color-muted)]">
        {project.impact ?? project.summary}
      </p>

      <p className="mt-4 font-mono text-[12px] leading-relaxed text-[var(--color-faint)]">
        {project.technologies.slice(0, emphasis ? 7 : 5).join("  ·  ")}
      </p>

      <Link
        to={`/work/${project.id}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] no-underline hover:underline"
      >
        Case study
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
