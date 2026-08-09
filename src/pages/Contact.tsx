import { ExternalLink } from "@/components/ExternalLink";
import { profile } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

export function Contact() {
  return (
    <div className="animate-fade mx-auto max-w-2xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Contact</h1>
        <p className="mt-3 text-[var(--color-muted)]">
          Best reached by email or LinkedIn for internships, security-engineering roles, and
          project walkthroughs of private repositories.
        </p>
      </header>

      <ul className="space-y-3">
        <li className="surface flex flex-col gap-1 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-[var(--color-faint)]">Email</span>
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-[var(--color-accent)] no-underline hover:underline"
          >
            {profile.email}
          </a>
        </li>
        <li className="surface flex flex-col gap-1 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-[var(--color-faint)]">LinkedIn</span>
          <ExternalLink
            href={profile.linkedin}
            className="font-medium text-[var(--color-accent)] no-underline hover:underline"
          >
            linkedin.com/in/niva-duangchanok-phueklieng
          </ExternalLink>
        </li>
        <li className="surface flex flex-col gap-1 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-[var(--color-faint)]">GitHub</span>
          <ExternalLink
            href={profile.github}
            className="font-medium text-[var(--color-accent)] no-underline hover:underline"
          >
            github.com/{profile.githubHandle}
          </ExternalLink>
        </li>
        <li className="surface flex flex-col gap-1 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-[var(--color-faint)]">Location</span>
          <span className="font-medium">{profile.location}</span>
        </li>
        {profile.phone && (
          <li className="surface flex flex-col gap-1 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm text-[var(--color-faint)]">Phone</span>
            <a href={`tel:${profile.phone}`} className="font-medium no-underline">
              {profile.phone}
            </a>
          </li>
        )}
      </ul>

      <a
        href={assetUrl("resume.pdf")}
        className="inline-flex rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[#0b0f14] no-underline"
        download
      >
        Download resume (PDF)
      </a>
    </div>
  );
}
