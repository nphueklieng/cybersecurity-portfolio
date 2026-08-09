import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

export function Contact() {
  return (
    <div className="max-w-xl space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl">Contact</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-muted)]">
          For internships, security-minded software roles, or a walkthrough of project code,
          email is best.
        </p>
      </header>

      <dl className="space-y-5 border-t border-[var(--color-line)] pt-6 text-sm">
        <div className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
          <dt className="text-[var(--color-faint)]">Email</dt>
          <dd>
            <a
              href={`mailto:${profile.email}`}
              className="text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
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
        className="inline-block bg-[var(--color-accent)] px-4 py-2.5 text-sm font-medium text-[#101418] no-underline hover:opacity-90"
        download
      >
        Resume (PDF)
      </a>
    </div>
  );
}
