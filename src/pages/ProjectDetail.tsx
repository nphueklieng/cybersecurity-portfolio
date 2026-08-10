import { Link, Navigate, useParams } from "react-router-dom";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { getProject } from "@/data/projects";

export function ProjectDetail() {
  const { id } = useParams();
  const project = id ? getProject(id) : undefined;

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const isPrivate = !project.githubUrl && project.kind === "product";

  return (
    <article className="animate-rise mx-auto max-w-2xl">
      <Link
        to="/#work"
        className="text-sm text-[var(--color-faint)] no-underline hover:text-[var(--color-accent)]"
      >
        ← Work
      </Link>

      <header className="mt-5 border-b border-[var(--color-line)] pb-8">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--color-accent)] uppercase">
          {project.label} · {project.year}
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">{project.name}</h1>
        <p className="mt-3 text-lg text-[var(--color-muted)]">{project.subtitle}</p>
        {project.impact && (
          <p className="mt-4 text-[15px] text-[var(--color-ink)]">{project.impact}</p>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <ExternalLink
              href={project.githubUrl}
              className="rounded-md bg-[var(--color-accent)] px-3 py-2 text-sm font-semibold text-[#080b10] no-underline"
            >
              View source on GitHub
            </ExternalLink>
          ) : isPrivate ? (
            <p className="rounded-md border border-[var(--color-line)] px-3 py-2 text-sm text-[var(--color-muted)]">
              Source private ·{" "}
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`Walkthrough: ${project.name}`)}`}
                className="text-[var(--color-accent)] no-underline hover:underline"
              >
                request a walkthrough
              </a>
            </p>
          ) : null}
        </div>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed">
        <section>
          <h2 className="font-display text-xl font-bold">Problem</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-bold">Approach</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.solution}</p>
          <p className="mt-3 text-[var(--color-muted)]">{project.contribution}</p>
        </section>
        {project.outcomes && project.outcomes.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-bold">Outcome</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.securityNotes && project.securityNotes.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-bold">Security focus</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
              {project.securityNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.architecture && (
          <section>
            <h2 className="font-display text-xl font-bold">Architecture</h2>
            <p className="mt-2 text-[var(--color-muted)]">{project.architecture}</p>
          </section>
        )}
        <section>
          <h2 className="font-display text-xl font-bold">Stack</h2>
          <p className="mt-2 font-mono text-sm text-[var(--color-muted)]">
            {project.technologies.join(" · ")}
          </p>
        </section>
      </div>
    </article>
  );
}
