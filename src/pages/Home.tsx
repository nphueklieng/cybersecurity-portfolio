import { Link } from "react-router-dom";
import { ProjectCard } from "@/components/ProjectCard";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { courseworkProjects, featuredProjects } from "@/data/projects";
import { assetUrl } from "@/lib/assets";

export function Home() {
  return (
    <div className="space-y-20">
      <section className="animate-rise relative" aria-labelledby="hero-heading">
        <p className="font-mono text-xs tracking-[0.18em] text-[var(--color-accent)] uppercase">
          {profile.education.school} · GPA {profile.education.gpa} · {profile.location}
        </p>

        <h1
          id="hero-heading"
          className="font-display mt-5 max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          {profile.displayName}
        </h1>

        <p className="font-display mt-4 text-xl font-semibold text-[var(--color-accent)] sm:text-2xl">
          {profile.roleLine}
        </p>

        <p className="mt-2 text-base text-[var(--color-muted)] sm:text-lg">
          {profile.title}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-[17px]">
          {profile.tagline}
        </p>

        <p className="mt-4 font-mono text-xs tracking-wide text-[var(--color-faint)] sm:text-sm">
          {profile.specialty}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={assetUrl("resume.pdf")}
            className="rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[#080b10] no-underline transition-opacity hover:opacity-90"
            download
          >
            Download resume
          </a>
          <ExternalLink
            href={profile.linkedin}
            className="rounded-md border border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm text-[var(--color-ink)] no-underline hover:border-[var(--color-accent-dim)]"
          >
            LinkedIn
          </ExternalLink>
          <ExternalLink
            href={profile.github}
            className="rounded-md border border-[var(--color-line)] px-4 py-2.5 text-sm text-[var(--color-muted)] no-underline hover:text-[var(--color-ink)]"
          >
            GitHub
          </ExternalLink>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-[var(--color-line)] px-4 py-2.5 text-sm text-[var(--color-muted)] no-underline hover:text-[var(--color-ink)]"
          >
            Email
          </a>
        </div>
      </section>

      <section aria-labelledby="work-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="work-heading" className="font-display text-3xl font-bold sm:text-4xl">
              Selected work
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--color-muted)]">
              Case studies from systems I’ve built—authorization, auditability, and product delivery.
            </p>
          </div>
          <Link
            to="/about"
            className="text-sm text-[var(--color-accent)] no-underline hover:underline"
          >
            About & experience
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      <section aria-labelledby="coursework-heading" className="surface rounded-xl p-5 sm:p-6">
        <h2
          id="coursework-heading"
          className="font-display text-xl font-bold text-[var(--color-ink)]"
        >
          Coursework
        </h2>
        <ul className="mt-4 space-y-3">
          {courseworkProjects.map((project) => (
            <li
              key={project.id}
              className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--color-line)] pt-3 text-sm first:border-t-0 first:pt-0"
            >
              <div>
                <Link
                  to={`/work/${project.id}`}
                  className="font-medium text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                >
                  {project.name}
                </Link>
                <span className="text-[var(--color-faint)]"> — {project.subtitle}</span>
              </div>
              <span className="font-mono text-xs text-[var(--color-faint)]">{project.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
