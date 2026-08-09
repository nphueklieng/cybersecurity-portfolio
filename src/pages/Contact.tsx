import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

export function Contact() {
  return (
    <div className="animate-rise mx-auto max-w-xl space-y-10">
      <header>
        <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-accent)] uppercase">
          Contact
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">Let’s talk</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-muted)]">
          For internships, security-minded software roles, or a walkthrough of project code,
          email is best.
        </p>
      </header>

      <dl className="surface space-y-5 rounded-xl p-5 text-sm sm:p-6">
        <div className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
          <dt className="text-[var(--color-faint)]">Email</dt>
          <dd>
            <a
              href={`mailto:${profile.email}`}
              className="text-[var(--color-accent)] no-underline hover:underline"
            >
              {profile.email}
            </a>
          </dd>
        </div>
        <div className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
          <dt className="text-[var(--color-faint)]">LinkedIn</dt>
          <dd>
            <ExternalLink
              href={profile.linkedin}
              className="text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
            >
              niva-duangchanok-phueklieng
            </ExternalLink>
          </dd>
        </div>
        <div className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
          <dt className="text-[var(--color-faint)]">GitHub</dt>
          <dd>
            <ExternalLink
              href={profile.github}
              className="text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
            >
              @{profile.githubHandle}
            </ExternalLink>
          </dd>
        </div>
        <div className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
          <dt className="text-[var(--color-faint)]">Based in</dt>
          <dd className="text-[var(--color-muted)]">{profile.location}</dd>
        </div>
      </dl>

      <a
        href={assetUrl("resume.pdf")}
        className="inline-block rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[#080b10] no-underline hover:opacity-90"
        download
      >
        Resume (PDF)
      </a>
    </div>
  );
}
