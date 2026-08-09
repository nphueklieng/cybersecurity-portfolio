import { Link, Navigate, useParams } from "react-router-dom";
import { ExternalLink } from "@/components/ExternalLink";
import { getProject } from "@/data/projects";

export function ProjectDetail() {
  const { id } = useParams();
  const project = id ? getProject(id) : undefined;

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <article className="max-w-2xl">
      <Link
        to="/"
        className="text-sm text-[var(--color-faint)] no-underline hover:text-[var(--color-accent)]"
      >
        ← Work
      </Link>

      <header className="mt-5 border-b border-[var(--color-line)] pb-8">
        <p className="text-sm text-[var(--color-faint)]">{project.year}</p>
        <h1 className="mt-2 text-3xl sm:text-4xl">{project.name}</h1>
        <p className="mt-2 text-lg text-[var(--color-muted)]">{project.subtitle}</p>
        {project.githubUrl && (
          <ExternalLink
            href={project.githubUrl}
            className="mt-5 inline-block text-sm text-[var(--color-accent)] no-underline hover:underline"
          >
            View source on GitHub
          </ExternalLink>
        )}
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed">
        <section>
          <h2 className="text-lg">Overview</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.summary}</p>
        </section>
        <section>
          <h2 className="text-lg">Context</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.problem}</p>
        </section>
        <section>
          <h2 className="text-lg">Approach</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.solution}</p>
        </section>
        <section>
          <h2 className="text-lg">What I built</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.contribution}</p>
        </section>
        {project.architecture && (
          <section>
            <h2 className="text-lg">Implementation notes</h2>
            <p className="mt-2 text-[var(--color-muted)]">{project.architecture}</p>
          </section>
        )}
        {project.securityNotes && project.securityNotes.length > 0 && (
          <section>
            <h2 className="text-lg">Security focus</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
              {project.securityNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h2 className="text-lg">Stack</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.technologies.join(" · ")}</p>
        </section>
        {project.outcomes && project.outcomes.length > 0 && (
          <section>
            <h2 className="text-lg">Outcomes</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
