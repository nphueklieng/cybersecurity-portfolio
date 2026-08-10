import { profile } from "@/data/profile";
import { ExternalLink } from "./ExternalLink";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-[11px] text-[var(--color-faint)]">{profile.legalName}</p>
        <div className="flex gap-5 text-[11px] text-[var(--color-faint)]">
          <a
            href={`mailto:${profile.email}`}
            className="no-underline transition-colors hover:text-[var(--color-ink)]"
          >
            Email
          </a>
          <ExternalLink
            href={profile.linkedin}
            className="no-underline transition-colors hover:text-[var(--color-ink)]"
          >
            LinkedIn
          </ExternalLink>
          <ExternalLink
            href={profile.github}
            className="no-underline transition-colors hover:text-[var(--color-ink)]"
          >
            GitHub
          </ExternalLink>
        </div>
      </div>
    </footer>
  );
}
