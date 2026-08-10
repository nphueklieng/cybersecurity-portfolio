import { Link } from "react-router-dom";
import { ProjectCard } from "@/components/ProjectCard";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { flagshipProjects, supportingProjects } from "@/data/projects";
import { assetUrl } from "@/lib/assets";

export function Home() {
  return (
    <div className="space-y-16">
      <section aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="font-display text-4xl font-semibold sm:text-5xl">
          {profile.displayName}
        </h1>
        <p className="mt-3 text-lg text-[var(--color-muted)]">{profile.title}</p>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--color-muted)]">
          {profile.tagline}
        </p>
        <p className="mt-4 text-sm text-[var(--color-faint)]">{profile.location}</p>

        <p className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a
            href={assetUrl("resume.pdf")}
            className="text-[var(--color-accent)] no-underline hover:underline"
            download
          >
            Resume
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
          >
            {profile.email}
          </a>
          <ExternalLink
            href={profile.linkedin}
            className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
          >
            LinkedIn
          </ExternalLink>
          <ExternalLink
            href={profile.github}
            className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
          >
            GitHub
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
          {supportingProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <p className="text-sm text-[var(--color-faint)]">
        Coursework and the rest of my background are on the{" "}
        <Link to="/about" className="text-[var(--color-accent)] no-underline hover:underline">
          about page
        </Link>
        .
      </p>
    </div>
  );
}
