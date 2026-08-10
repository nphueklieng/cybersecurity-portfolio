import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

export function Contact() {
  return (
    <div className="max-w-lg space-y-8">
      <header>
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">Contact</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-muted)]">
          Email is the fastest way to reach me. Happy to talk internships or walk through project
          code on a call.
        </p>
      </header>

      <dl className="space-y-4 border-t border-[var(--color-line)] pt-6 text-sm">
        <div className="sm:grid sm:grid-cols-[5.5rem_1fr] sm:gap-4">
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
        <div className="sm:grid sm:grid-cols-[5.5rem_1fr] sm:gap-4">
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
        <div className="sm:grid sm:grid-cols-[5.5rem_1fr] sm:gap-4">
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
        <div className="sm:grid sm:grid-cols-[5.5rem_1fr] sm:gap-4">
          <dt className="text-[var(--color-faint)]">Location</dt>
          <dd className="text-[var(--color-muted)]">{profile.location}</dd>
        </div>
      </dl>

      <a
        href={assetUrl("resume.pdf")}
        className="inline-block text-sm text-[var(--color-accent)] no-underline hover:underline"
        download
      >
        Resume PDF
      </a>
    </div>
  );
}
