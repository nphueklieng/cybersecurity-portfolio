import { profile } from "@/data/profile";
import { ExternalLink } from "./ExternalLink";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--color-line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {profile.legalName}. Built for recruiters — substance over spectacle.
        </p>
        <div className="flex flex-wrap gap-4">
          <ExternalLink href={profile.github} className="hover:text-[var(--color-accent)]">
            GitHub
          </ExternalLink>
          <ExternalLink href={profile.linkedin} className="hover:text-[var(--color-accent)]">
            LinkedIn
          </ExternalLink>
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--color-accent)]">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
