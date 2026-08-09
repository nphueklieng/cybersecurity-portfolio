import { Link } from "react-router-dom";
import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

export function About() {
  return (
    <div className="animate-fade mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">About</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          {profile.legalName} · {profile.displayName}
        </p>
      </header>

      <div className="space-y-4 text-[15px] leading-relaxed text-[var(--color-muted)]">
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>

      <blockquote className="surface rounded-xl border-l-2 border-l-[var(--color-accent)] p-5 text-[var(--color-ink)]">
        <p className="font-display text-lg">“{profile.philosophy}”</p>
      </blockquote>

      <section className="surface rounded-xl p-5">
        <h2 className="font-display text-xl font-bold">Education</h2>
        <p className="mt-3 font-medium text-[var(--color-ink)]">{profile.education.school}</p>
        <p className="text-sm text-[var(--color-muted)]">{profile.education.degree}</p>
        <p className="mt-1 font-mono text-xs text-[var(--color-faint)]">
          {profile.education.start} – {profile.education.end} · GPA {profile.education.gpa}
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/projects"
          className="rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[#0b0f14] no-underline"
        >
          See projects
        </Link>
        <a
          href={assetUrl("resume.pdf")}
          className="rounded-md border border-[var(--color-line)] px-4 py-2.5 text-sm no-underline"
          download
        >
          Resume PDF
        </a>
        <ExternalLink
          href={profile.linkedin}
          className="rounded-md border border-[var(--color-line)] px-4 py-2.5 text-sm no-underline"
        >
          LinkedIn
        </ExternalLink>
      </div>
    </div>
  );
}
