import { Link, Navigate, useParams } from "react-router-dom";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { getProject } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { assetUrl } from "@/lib/assets";

export function ProjectDetail() {
  const { id } = useParams();
  const project = id ? getProject(id) : undefined;

  useDocumentTitle(project?.name);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const isPrivate = !project.githubUrl && project.kind === "product";
  const diagramSrc = project.diagram ? assetUrl(project.diagram) : null;

  return (
    <article className="page-section max-w-3xl pt-10">
      <Link
        to={{ pathname: "/", hash: "projects" }}
        className="text-sm text-[#555] no-underline transition-colors hover:text-[var(--color-role)]"
      >
        Back to work
      </Link>

      <header className="mt-8 border-b border-[rgba(255,255,255,0.07)] pb-10">
        <p className="font-mono text-xs tracking-wide text-[#555]">
          {project.year} · {project.label}
        </p>
        <h1 className="font-display mt-3 text-3xl font-light tracking-tight text-[#e8e8e8] sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-4 text-lg font-light leading-relaxed text-[#888]">{project.subtitle}</p>

        {project.githubUrl ? (
          <ExternalLink
            href={project.githubUrl}
            className="mt-6 inline-block text-sm text-[var(--color-role)] no-underline transition-colors hover:text-[#e8e8e8]"
          >
            GitHub
          </ExternalLink>
        ) : isPrivate ? (
          <p className="mt-6 text-sm text-[#888]">
            Code is not public yet.{" "}
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`${project.name} walkthrough`)}`}
              className="text-[var(--color-role)] no-underline transition-colors hover:text-[#e8e8e8]"
            >
              Email for a walkthrough
            </a>
            .
          </p>
        ) : null}
      </header>

      {diagramSrc ? (
        <img
          src={diagramSrc}
          alt={`${project.name} architecture diagram`}
          className="mt-10 w-full border border-[rgba(255,255,255,0.07)] bg-[#111]"
        />
      ) : null}

      <div className="mt-12 space-y-12 text-[15px] leading-relaxed">
        <section>
          <h2 className="font-display text-xl font-light tracking-tight text-[#e8e8e8]">
            Why I built it
          </h2>
          <p className="mt-3 text-[#888]">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-light tracking-tight text-[#e8e8e8]">
            What it does
          </h2>
          <p className="mt-3 text-[#888]">{project.solution}</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-light tracking-tight text-[#e8e8e8]">
            My part
          </h2>
          <p className="mt-3 text-[#888]">{project.contribution}</p>
        </section>
        {project.outcomes && project.outcomes.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-light tracking-tight text-[#e8e8e8]">
              Results
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#888]">
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.securityNotes && project.securityNotes.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-light tracking-tight text-[#e8e8e8]">
              Security
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#888]">
              {project.securityNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.architecture && (
          <section>
            <h2 className="font-display text-xl font-light tracking-tight text-[#e8e8e8]">
              Architecture
            </h2>
            <p className="mt-3 text-[#888]">{project.architecture}</p>
          </section>
        )}
        <section>
          <h2 className="font-display text-xl font-light tracking-tight text-[#e8e8e8]">
            Stack
          </h2>
          <p className="mt-3 text-sm text-[#555]">{project.technologies.join(", ")}</p>
        </section>
      </div>
    </article>
  );
}
