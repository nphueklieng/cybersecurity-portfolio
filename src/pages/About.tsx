import { ExternalLink } from "@/components/ExternalLink";
import { awards, experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { courseworkProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { assetUrl } from "@/lib/assets";
import { Link } from "react-router-dom";

export function About() {
  return (
    <div className="space-y-14">
      <header>
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">About</h1>
        <p className="mt-2 text-sm text-[var(--color-faint)]">{profile.legalName}</p>
      </header>

      <div className="space-y-4 text-[16px] leading-relaxed text-[var(--color-muted)]">
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 28)}>{paragraph}</p>
        ))}
      </div>

      <section>
        <h2 className="font-display text-xl font-semibold">School</h2>
        <div className="mt-3 border-t border-[var(--color-line)] pt-4">
          <p className="text-[var(--color-ink)]">{profile.education.school}</p>
          <p className="text-sm text-[var(--color-muted)]">
            {profile.education.degree}, {profile.education.start}–{profile.education.end}
          </p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">GPA {profile.education.gpa}</p>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold">Experience</h2>
        <ol className="mt-3 space-y-8">
          {experience.map((item) => (
            <li key={item.id} className="border-t border-[var(--color-line)] pt-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <div>
                  <h3 className="font-sans text-base font-medium text-[var(--color-ink)]">
                    {item.role}
                  </h3>
                  <p className="text-sm text-[var(--color-muted)]">{item.organization}</p>
                </div>
                <p className="text-sm text-[var(--color-faint)]">
                  {item.start} – {item.end}
                </p>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-muted)]">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold">Skills I actually use</h2>
        <dl className="mt-3 space-y-3 border-t border-[var(--color-line)] pt-4">
          {skillGroups.map((group) => (
            <div key={group.name} className="sm:grid sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <dt className="text-sm text-[var(--color-faint)]">{group.name}</dt>
              <dd className="text-sm text-[var(--color-muted)]">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold">Coursework</h2>
        <ul className="mt-3 space-y-2 border-t border-[var(--color-line)] pt-4 text-sm">
          {courseworkProjects.map((project) => (
            <li key={project.id} className="flex justify-between gap-3">
              <Link
                to={`/work/${project.id}`}
                className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
              >
                {project.name}
                <span className="text-[var(--color-faint)]"> · {project.subtitle}</span>
              </Link>
              <span className="text-[var(--color-faint)]">{project.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold">Award</h2>
        <ul className="mt-3 space-y-2 border-t border-[var(--color-line)] pt-4">
          {awards.map((award) => (
            <li key={award.id}>
              <p className="text-[var(--color-ink)]">{award.title}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{award.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <a
          href={assetUrl("resume.pdf")}
          className="text-[var(--color-accent)] no-underline hover:underline"
          download
        >
          Resume PDF
        </a>
        <ExternalLink
          href={profile.linkedin}
          className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
        >
          LinkedIn
        </ExternalLink>
      </p>
    </div>
  );
}
