import { Link, Navigate, useParams } from "react-router-dom";
import { ExternalLink } from "@/components/ExternalLink";
import { getProject } from "@/data/projects";

export function ProjectDetail() {
  const { id } = useParams();
  const project = id ? getProject(id) : undefined;

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <article className="animate-fade mx-auto max-w-3xl">
      <Link
        to="/projects"
        className="text-sm text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
      >
        ← All projects
      </Link>

      <header className="mt-4 border-b border-[var(--color-line)] pb-8">
        <p className="font-mono text-xs tracking-wide text-[var(--color-accent)] uppercase">
          {project.year}
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">{project.name}</h1>
        <p className="mt-2 text-lg text-[var(--color-muted)]">{project.subtitle}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {project.githubUrl && project.sourceVisibility === "public" && (
            <ExternalLink
              href={project.githubUrl}
              className="rounded-md bg-[var(--color-accent)] px-3 py-2 text-sm font-semibold text-[#0b0f14] no-underline"
            >
              View on GitHub
            </ExternalLink>
          )}
          {project.githubUrl && project.sourceVisibility === "private" && (
            <span className="rounded-md border border-[var(--color-line)] px-3 py-2 text-sm text-[var(--color-muted)]">
              Private repository — available on request
            </span>
          )}
          {project.liveUrl && (
            <ExternalLink
              href={project.liveUrl}
              className="rounded-md border border-[var(--color-line)] px-3 py-2 text-sm no-underline hover:border-[var(--color-accent-dim)]"
            >
              Live demo
            </ExternalLink>
          )}
        </div>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed">
        <section>
          <h2 className="font-display text-xl font-bold">Problem</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-bold">Solution</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.solution}</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-bold">My contribution</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.contribution}</p>
        </section>
        {project.architecture && (
          <section>
            <h2 className="font-display text-xl font-bold">Architecture / implementation</h2>
            <p className="mt-2 text-[var(--color-muted)]">{project.architecture}</p>
          </section>
        )}
        <section>
          <h2 className="font-display text-xl font-bold">Security concepts</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
            {project.securityConcepts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-bold">Technologies</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-[var(--color-bg-soft)] px-2.5 py-1 font-mono text-xs text-[var(--color-muted)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
        {project.results && project.results.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-bold">Verified outcomes</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
              {project.results.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h2 className="font-display text-xl font-bold">Highlights</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
