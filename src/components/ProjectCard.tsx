import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  return (
    <article className="border-t border-[var(--color-line)] py-8 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-2xl text-[var(--color-ink)]">
          <Link to={`/work/${project.id}`} className="no-underline hover:text-[var(--color-accent)]">
            {project.name}
          </Link>
        </h3>
        <p className="text-sm text-[var(--color-faint)]">{project.year}</p>
      </div>
      <p className="mt-1 text-sm text-[var(--color-accent-dim)]">{project.subtitle}</p>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--color-muted)]">
        {project.summary}
      </p>
      <p className="mt-3 text-sm text-[var(--color-faint)]">
        {project.technologies.slice(0, 6).join(" · ")}
      </p>
      <Link
        to={`/work/${project.id}`}
        className="mt-4 inline-block text-sm text-[var(--color-accent)] no-underline hover:underline"
      >
        Read more
      </Link>
    </article>
  );
}
