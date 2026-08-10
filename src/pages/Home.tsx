import { Link } from "react-router-dom";
import { ProjectCard } from "@/components/ProjectCard";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { flagshipProjects, supportingProjects } from "@/data/projects";
import { assetUrl } from "@/lib/assets";

export function Home() {
  return (
    <div className="space-y-14">
      <section aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="font-display text-4xl font-semibold sm:text-5xl">
          {profile.displayName}
        </h1>
        <p className="mt-3 text-[15px] text-[var(--color-ink)]">
          {profile.title} · GPA {profile.education.gpa} · {profile.location}
        </p>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--color-muted)]">
          {profile.tagline}
        </p>
        <p className="mt-3 text-sm text-[var(--color-faint)]">
          Looking for SWE / security engineering internships.
        </p>

        <p className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a
            href={assetUrl("resume.pdf")}
            className="font-medium text-[var(--color-accent)] no-underline hover:underline"
            download
          >
            Resume
          </a>
          <a href="#work" className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]">
            Projects
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
          >
            Email
          </a>
          <ExternalLink
            href={profile.linkedin}
            className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
          >
            LinkedIn
          </ExternalLink>
        </p>
      </section>

      <section id="work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="font-display text-2xl font-semibold">
          Projects
        </h2>
        <div className="mt-6">
          {flagshipProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featured />
          ))}
        </div>
      </section>

      <section aria-labelledby="more-heading">
        <h2 id="more-heading" className="text-sm font-medium text-[var(--color-faint)]">
          Also
        </h2>
        <ul className="mt-3 space-y-0">
          {supportingProjects.map((project) => (
            <li
              key={project.id}
              className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--color-line)] py-3 text-sm"
            >
              <div>
                <Link
                  to={`/work/${project.id}`}
                  className="font-medium text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                >
                  {project.name}
                </Link>
                <span className="text-[var(--color-faint)]">
                  {" "}
                  — {project.impact ?? project.subtitle}
                </span>
              </div>
              <span className="text-[var(--color-faint)]">{project.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-sm text-[var(--color-faint)]">
        School, experience, and coursework →{" "}
        <Link to="/about" className="text-[var(--color-accent)] no-underline hover:underline">
          about
        </Link>
      </p>
    </div>
  );
}
