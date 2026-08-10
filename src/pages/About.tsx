import { ExternalLink } from "@/components/ExternalLink";
import { awards, experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { assetUrl } from "@/lib/assets";

export function About() {
  return (
    <div className="animate-rise mx-auto max-w-2xl space-y-14">
      <header>
        <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-accent)] uppercase">
          About
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">{profile.displayName}</h1>
        <p className="mt-2 text-sm text-[var(--color-faint)]">{profile.legalName}</p>
      </header>

      <div className="space-y-4 text-[16px] leading-relaxed text-[var(--color-muted)]">
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <p className="surface rounded-xl p-5 font-mono text-sm leading-relaxed text-[var(--color-muted)]">
        {profile.agentRiskNote}
      </p>

      <section aria-labelledby="edu-heading">
        <h2 id="edu-heading" className="font-display text-2xl font-bold">
          Education
        </h2>
        <div className="surface mt-4 rounded-xl p-5">
          <p className="font-medium text-[var(--color-ink)]">{profile.education.school}</p>
          <p className="text-sm text-[var(--color-muted)]">
            {profile.education.degree} · {profile.education.start}–{profile.education.end}
          </p>
          <p className="mt-2 font-mono text-sm text-[var(--color-accent)]">
            GPA {profile.education.gpa} / 4.00
          </p>
        </div>
      </section>

      <section aria-labelledby="exp-heading">
        <h2 id="exp-heading" className="font-display text-2xl font-bold">
          Experience
        </h2>
        <ol className="mt-4 space-y-4">
          {experience.map((item) => (
            <li key={item.id} className="surface rounded-xl p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-sans text-base font-semibold text-[var(--color-ink)]">
                    {item.role}
                  </h3>
                  <p className="text-sm text-[var(--color-accent)]">{item.organization}</p>
                </div>
                <p className="font-mono text-xs text-[var(--color-faint)]">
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
        <h2 id="skills-heading" className="font-display text-2xl font-bold">
          Skills
        </h2>
        <dl className="surface mt-4 space-y-4 rounded-xl p-5">
          {skillGroups.map((group) => (
            <div key={group.name} className="sm:grid sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="font-mono text-xs tracking-wide text-[var(--color-accent)] uppercase">
                {group.name}
              </dt>
              <dd className="mt-1 text-sm text-[var(--color-muted)] sm:mt-0">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="awards-heading">
        <h2 id="awards-heading" className="font-display text-2xl font-bold">
          Awards
        </h2>
        <ul className="mt-4 space-y-3">
          {awards.map((award) => (
            <li key={award.id} className="surface rounded-xl p-5">
              <p className="font-medium text-[var(--color-ink)]">{award.title}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{award.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <a
          href={assetUrl("resume.pdf")}
          className="rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[#080b10] no-underline"
          download
        >
          Download resume
        </a>
        <ExternalLink
          href={profile.linkedin}
          className="rounded-md border border-[var(--color-line)] px-4 py-2.5 text-sm no-underline hover:border-[var(--color-accent-dim)]"
        >
          LinkedIn
        </ExternalLink>
      </div>
    </div>
  );
}
