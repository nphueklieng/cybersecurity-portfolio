import { useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

const links = [
  { hash: "about", label: "About" },
  { hash: "experience", label: "Experience" },
  { hash: "projects", label: "Projects" },
  { hash: "skills", label: "Skills" },
  { hash: "contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 h-[60px] border-b border-white/[0.07] bg-[rgba(8,8,8,0.49)] backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          className="font-display text-sm font-semibold tracking-[0.12em] text-[var(--color-ink)] no-underline uppercase transition-colors hover:text-white"
          onClick={() => setOpen(false)}
        >
          {profile.shortName.toUpperCase()}
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-px w-5 bg-[var(--color-ink)] transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-[var(--color-ink)] transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-[var(--color-ink)] transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
          />
        </button>

        <nav
          id="site-nav"
          className={`${
            open ? "flex" : "hidden"
          } absolute top-[60px] right-0 left-0 flex-col gap-1 border-b border-white/[0.07] bg-[rgba(8,8,8,0.95)] px-5 py-4 backdrop-blur-md md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
          aria-label="Primary"
        >
          {links.map((link) => (
            <Link
              key={link.hash}
              to={{ pathname: "/", hash: link.hash }}
              onClick={() => setOpen(false)}
              className="flex min-h-10 items-center text-[12px] tracking-[0.03em] text-[var(--color-muted)] no-underline transition-colors hover:text-white md:min-h-0"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={assetUrl(profile.resumePath.replace(/^\//, ""))}
            className="flex min-h-10 items-center text-[11px] tracking-wide text-[var(--color-ink)] no-underline transition-colors hover:text-white md:min-h-0 md:ml-1"
            download
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
