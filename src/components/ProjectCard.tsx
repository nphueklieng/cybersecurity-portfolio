import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  return (
    <Link to={`/work/${project.id}`} className="project-card">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h3 className="project-title">{project.name}</h3>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">{project.year}</span>
      </div>
      <p className="project-desc">{project.impact ?? project.summary}</p>
      <div className="mb-4">
        {project.technologies.slice(0, 4).map((tech) => (
          <span key={tech} className="pill">
            {tech}
          </span>
        ))}
      </div>
      <span className="project-link">View project →</span>
    </Link>
  );
}
