import { useState } from "react";
import { NavLink } from "react-router-dom";
import { profile } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

const links = [
  { to: "/", label: "Work", end: true },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[color-mix(in_oklab,var(--color-bg)_90%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <NavLink
          to="/"
          className="font-display text-lg tracking-tight text-[var(--color-ink)] no-underline"
          onClick={() => setOpen(false)}
        >
          {profile.displayName}
        </NavLink>

        <button
          type="button"
          className="border border-[var(--color-line)] px-3 py-1.5 text-sm text-[var(--color-ink)] md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="site-nav"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-5 py-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
          aria-label="Primary"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={"end" in link ? link.end : false}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                [
                  "py-1 text-sm no-underline transition-colors",
                  isActive
                    ? "text-[var(--color-ink)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)]",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={assetUrl("resume.pdf")}
            className="py-1 text-sm text-[var(--color-accent)] no-underline hover:underline md:ml-2"
            download
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
