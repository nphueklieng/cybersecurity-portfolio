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
    <article className="max-w-xl">
      <Link
        to="/#work"
        className="text-sm text-[var(--color-faint)] no-underline hover:text-[var(--color-accent)]"
      >
        ← Projects
      </Link>

      <header className="mt-5 border-b border-[var(--color-line)] pb-8">
        <p className="text-sm text-[var(--color-faint)]">
          {project.year} · {project.label}
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold sm:text-4xl">{project.name}</h1>
        <p className="mt-2 text-lg text-[var(--color-muted)]">{project.subtitle}</p>

        {project.githubUrl ? (
          <ExternalLink
            href={project.githubUrl}
            className="mt-5 inline-block text-sm text-[var(--color-accent)] no-underline hover:underline"
          >
            GitHub
          </ExternalLink>
        ) : isPrivate ? (
          <p className="mt-5 text-sm text-[var(--color-muted)]">
            Code isn’t public.{" "}
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`${project.name} walkthrough`)}`}
              className="text-[var(--color-accent)] no-underline hover:underline"
            >
              Email me
            </a>{" "}
            if you want a walkthrough.
          </p>
        ) : null}
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed">
        <section>
          <h2 className="font-display text-lg font-semibold">Why I built it</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold">What it does</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.solution}</p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold">My part</h2>
          <p className="mt-2 text-[var(--color-muted)]">{project.contribution}</p>
        </section>
        {project.outcomes && project.outcomes.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-semibold">Where it landed</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.securityNotes && project.securityNotes.length > 0 && (
          <section>
            <h2 className="font-display text-lg font-semibold">Security bits</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--color-muted)]">
              {project.securityNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.architecture && (
          <section>
            <h2 className="font-display text-lg font-semibold">How it’s put together</h2>
            <p className="mt-2 text-[var(--color-muted)]">{project.architecture}</p>
          </section>
        )}
        <section>
          <h2 className="font-display text-lg font-semibold">Stack</h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            {project.technologies.join(", ")}
          </p>
        </section>
      </div>
    </article>
  );
}
