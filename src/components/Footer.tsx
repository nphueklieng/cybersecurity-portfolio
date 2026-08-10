import { profile } from "@/data/profile";
import { ExternalLink } from "./ExternalLink";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--color-line)]">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 px-5 py-8 text-sm text-[var(--color-faint)] sm:flex-row sm:justify-between sm:px-6">
        <p>{profile.legalName}</p>
        <div className="flex gap-5">
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--color-accent)]">
            Email
          </a>
          <ExternalLink href={profile.linkedin} className="hover:text-[var(--color-accent)]">
            LinkedIn
          </ExternalLink>
          <ExternalLink href={profile.github} className="hover:text-[var(--color-accent)]">
            GitHub
          </ExternalLink>
        </div>
      </div>
    </footer>
  );
}
