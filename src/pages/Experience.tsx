import { awards, experience } from "@/data/experience";
import { profile } from "@/data/profile";

export function Experience() {
  return (
    <div className="animate-fade mx-auto max-w-3xl space-y-10">
      <header>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Experience & education</h1>
        <p className="mt-3 text-[var(--color-muted)]">
          Roles and awards as listed on the current resume. Product work such as AIOS and AetherX
          is detailed on the Projects page.
        </p>
      </header>

      <section aria-labelledby="edu-heading">
        <h2 id="edu-heading" className="font-display text-xl font-bold">
          Education
        </h2>
        <div className="surface mt-4 rounded-xl p-5">
          <p className="font-medium">{profile.education.school}</p>
          <p className="text-sm text-[var(--color-muted)]">{profile.education.degree}</p>
          <p className="mt-2 font-mono text-xs text-[var(--color-faint)]">
            {profile.education.start} – {profile.education.end}
          </p>
          <p className="mt-1 text-sm text-[var(--color-accent)]">GPA {profile.education.gpa}</p>
        </div>
      </section>

      <section aria-labelledby="exp-heading">
        <h2 id="exp-heading" className="font-display text-xl font-bold">
          Experience
        </h2>
        <ol className="mt-4 space-y-4">
          {experience.map((item) => (
            <li key={item.id} className="surface rounded-xl p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-semibold text-[var(--color-ink)]">{item.role}</h3>
                  <p className="text-sm text-[var(--color-accent)]">{item.organization}</p>
                </div>
                <p className="font-mono text-xs text-[var(--color-faint)]">
                  {item.start} – {item.end} · {item.location}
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

      <section aria-labelledby="awards-heading">
        <h2 id="awards-heading" className="font-display text-xl font-bold">
          Awards
        </h2>
        <ul className="mt-4 space-y-3">
          {awards.map((award) => (
            <li key={award.id} className="surface rounded-xl p-5">
              <h3 className="font-semibold">{award.title}</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{award.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
