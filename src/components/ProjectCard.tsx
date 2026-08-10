import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: Props) {
  return (
    <article className="border-t border-[var(--color-line)] py-8 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3
          className={[
            "font-display font-semibold",
            featured ? "text-2xl sm:text-3xl" : "text-xl",
          ].join(" ")}
        >
          <Link to={`/work/${project.id}`} className="no-underline hover:text-[var(--color-accent)]">
            {project.name}
          </Link>
        </h3>
        <span className="text-sm text-[var(--color-faint)]">{project.year}</span>
      </div>

      <p className="mt-1 text-sm text-[var(--color-muted)]">{project.subtitle}</p>

      <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-muted)]">
        {featured ? project.summary : (project.impact ?? project.summary)}
      </p>

      {featured && project.impact && (
        <p className="mt-3 text-[15px] text-[var(--color-ink)]">{project.impact}</p>
      )}

      <p className="mt-3 text-xs text-[var(--color-faint)]">{project.label}</p>

      <Link
        to={`/work/${project.id}`}
        className="mt-4 inline-block text-sm text-[var(--color-accent)] no-underline hover:underline"
      >
        More about {project.name}
      </Link>
    </article>
  );
}
