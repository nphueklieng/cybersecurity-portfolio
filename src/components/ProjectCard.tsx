import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  index?: number;
};

export function ProjectCard({ project, index = 0 }: Props) {
  return (
    <article
      className="surface group flex h-full flex-col rounded-xl p-5 transition-[border-color,transform] duration-300 hover:border-[var(--color-accent-dim)] animate-rise"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs tracking-wide text-[var(--color-accent)] uppercase">
            {project.year}
          </p>
          <h3 className="font-display mt-1 text-xl font-bold text-[var(--color-ink)]">
            <Link to={`/projects/${project.id}`} className="no-underline hover:text-[var(--color-accent)]">
              {project.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{project.subtitle}</p>
        </div>
        <span className="shrink-0 rounded-md border border-[var(--color-line)] px-2 py-1 font-mono text-[10px] tracking-wide text-[var(--color-faint)] uppercase">
          {project.sourceVisibility === "public"
            ? "Public"
            : project.sourceVisibility === "private"
              ? "Private repo"
              : "Team project"}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[var(--color-muted)]">{project.problem}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.technologies.slice(0, 5).map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-[var(--color-bg-soft)] px-2 py-1 font-mono text-[11px] text-[var(--color-muted)]"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <Link
          to={`/projects/${project.id}`}
          className="text-sm font-medium text-[var(--color-accent)] no-underline hover:underline"
        >
          View details →
        </Link>
      </div>
    </article>
  );
}
