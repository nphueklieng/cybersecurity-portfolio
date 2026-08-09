import { ExternalLink } from "@/components/ExternalLink";
import { awards, experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { assetUrl } from "@/lib/assets";

export function About() {
  return (
    <div className="space-y-14">
      <header>
        <h1 className="text-3xl sm:text-4xl">About</h1>
        <p className="mt-2 text-sm text-[var(--color-faint)]">
          {profile.legalName}
        </p>
      </header>

      <div className="space-y-4 text-[16px] leading-relaxed text-[var(--color-muted)]">
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <section aria-labelledby="edu-heading">
        <h2 id="edu-heading" className="text-xl">
          Education
        </h2>
        <div className="mt-4 border-t border-[var(--color-line)] pt-4">
          <p className="font-medium text-[var(--color-ink)]">{profile.education.school}</p>
          <p className="text-sm text-[var(--color-muted)]">
            {profile.education.degree} · {profile.education.start}–{profile.education.end}
          </p>
          <p className="mt-1 text-sm text-[var(--color-faint)]">GPA {profile.education.gpa}</p>
        </div>
      </section>

      <section aria-labelledby="exp-heading">
        <h2 id="exp-heading" className="text-xl">
          Experience
        </h2>
        <ol className="mt-4 space-y-8">
          {experience.map((item) => (
            <li key={item.id} className="border-t border-[var(--color-line)] pt-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-sans text-base font-semibold text-[var(--color-ink)]">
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

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="text-xl">
          Skills
        </h2>
        <dl className="mt-4 space-y-4 border-t border-[var(--color-line)] pt-4">
          {skillGroups.map((group) => (
            <div key={group.name} className="sm:grid sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="text-sm text-[var(--color-faint)]">{group.name}</dt>
              <dd className="mt-1 text-sm text-[var(--color-muted)] sm:mt-0">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="awards-heading">
        <h2 id="awards-heading" className="text-xl">
          Awards
        </h2>
        <ul className="mt-4 space-y-3 border-t border-[var(--color-line)] pt-4">
          {awards.map((award) => (
            <li key={award.id}>
              <p className="font-medium text-[var(--color-ink)]">{award.title}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{award.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-4 text-sm">
        <a
          href={assetUrl("resume.pdf")}
          className="text-[var(--color-accent)] no-underline hover:underline"
          download
        >
          Download resume
        </a>
        <ExternalLink
          href={profile.linkedin}
          className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
        >
          LinkedIn
        </ExternalLink>
      </div>
    </div>
  );
}
