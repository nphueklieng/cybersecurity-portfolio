import { Link } from "react-router-dom";
import { ProjectCard } from "@/components/ProjectCard";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { assetUrl } from "@/lib/assets";

export function Home() {
  return (
    <div className="space-y-20">
      <section className="relative animate-fade" aria-labelledby="hero-heading">
        <p className="font-mono text-xs tracking-[0.2em] text-[var(--color-accent)] uppercase">
          {profile.location} · UC Irvine CS · GPA {profile.education.gpa.split(" ")[0]}
        </p>
        <h1
          id="hero-heading"
          className="font-display mt-4 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl"
        >
          {profile.displayName}
        </h1>
        <p className="mt-3 font-display text-xl text-[var(--color-accent)] sm:text-2xl">
          {profile.title}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
          {profile.tagline}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
          {profile.focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-3 py-1.5 text-xs text-[var(--color-muted)]"
            >
              {area}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[#0b0f14] no-underline transition-opacity hover:opacity-90"
          >
            View projects
          </Link>
          <a
            href={assetUrl("resume.pdf")}
            className="rounded-md border border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] no-underline hover:border-[var(--color-accent-dim)]"
            download
          >
            Download resume
          </a>
          <ExternalLink
            href={profile.github}
            className="rounded-md border border-[var(--color-line)] px-4 py-2.5 text-sm text-[var(--color-muted)] no-underline hover:text-[var(--color-ink)]"
          >
            GitHub
          </ExternalLink>
          <ExternalLink
            href={profile.linkedin}
            className="rounded-md border border-[var(--color-line)] px-4 py-2.5 text-sm text-[var(--color-muted)] no-underline hover:text-[var(--color-ink)]"
          >
            LinkedIn
          </ExternalLink>
        </div>
      </section>

      <section aria-labelledby="featured-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="font-display text-2xl font-bold sm:text-3xl">
              Featured work
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">
              Security-minded systems and software projects grounded in real repositories and
              verified resume experience—not filler.
            </p>
          </div>
          <Link
            to="/projects"
            className="hidden text-sm text-[var(--color-accent)] no-underline hover:underline sm:inline"
          >
            All projects
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredProjects.slice(0, 6).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      <section
        className="surface rounded-xl p-6 sm:p-8"
        aria-labelledby="strengths-heading"
      >
        <h2 id="strengths-heading" className="font-display text-2xl font-bold">
          Technical strengths
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Authorization & control planes",
              body: "Agent identity, capability clearing, policy gateways, approvals, and kill-switch containment.",
            },
            {
              title: "Secure full-stack delivery",
              body: "TypeScript/React frontends with hardened APIs, sessions, rate limits, moderation, and deploy pipelines.",
            },
            {
              title: "Systems foundations",
              body: "Go services, Postgres/Redis, IR/search, and OS-level coursework that keeps designs grounded.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-sm font-semibold text-[var(--color-accent)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
