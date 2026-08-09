import { Link } from "react-router-dom";
import { ProjectCard } from "@/components/ProjectCard";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { courseworkProjects, featuredProjects } from "@/data/projects";
import { assetUrl } from "@/lib/assets";

export function Home() {
  return (
    <div className="space-y-16">
      <section aria-labelledby="hero-heading">
        <p className="text-sm text-[var(--color-muted)]">
          {profile.education.school} · GPA {profile.education.gpa} · {profile.location}
        </p>
        <h1 id="hero-heading" className="mt-4 text-4xl sm:text-5xl">
          {profile.displayName}
        </h1>
        <p className="mt-3 text-lg text-[var(--color-muted)]">
          {profile.title}
          <span className="text-[var(--color-faint)]"> — {profile.roleLine}</span>
        </p>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--color-muted)]">
          {profile.tagline}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <a
            href={assetUrl("resume.pdf")}
            className="bg-[var(--color-accent)] px-4 py-2.5 font-medium text-[#101418] no-underline hover:opacity-90"
            download
          >
            Resume
          </a>
          <ExternalLink href={profile.linkedin} className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]">
            LinkedIn
          </ExternalLink>
          <ExternalLink href={profile.github} className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]">
            GitHub
          </ExternalLink>
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
          >
            Email
          </a>
        </div>
      </section>

      <section aria-labelledby="work-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 id="work-heading" className="text-2xl sm:text-3xl">
            Selected work
          </h2>
          <Link
            to="/about"
            className="hidden text-sm text-[var(--color-faint)] no-underline hover:text-[var(--color-accent)] sm:inline"
          >
            About me
          </Link>
        </div>

        <div>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="coursework-heading">
        <h2 id="coursework-heading" className="text-xl text-[var(--color-muted)]">
          Coursework
        </h2>
        <ul className="mt-4 space-y-3">
          {courseworkProjects.map((project) => (
            <li key={project.id} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <div>
                <Link
                  to={`/work/${project.id}`}
                  className="text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                >
                  {project.name}
                </Link>
                <span className="text-[var(--color-faint)]"> — {project.subtitle}</span>
              </div>
              <span className="text-[var(--color-faint)]">{project.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
