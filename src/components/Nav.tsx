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
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)]/80 bg-[color-mix(in_oklab,var(--color-bg)_82%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <NavLink
          to="/"
          className="font-display text-lg font-bold tracking-tight text-[var(--color-ink)] no-underline"
          onClick={() => setOpen(false)}
        >
          {profile.shortName}
          <span className="ml-2 hidden font-sans text-sm font-normal text-[var(--color-faint)] sm:inline">
            {profile.roleLine}
          </span>
        </NavLink>

        <button
          type="button"
          className="rounded-md border border-[var(--color-line)] px-3 py-1.5 text-sm text-[var(--color-ink)] md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="site-nav"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-5 py-4 md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0`}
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
                  "rounded-md px-3 py-2 text-sm no-underline transition-colors",
                  isActive
                    ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                    : "text-[var(--color-muted)] hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-ink)]",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={assetUrl("resume.pdf")}
            className="mt-2 rounded-md bg-[var(--color-accent)] px-3 py-2 text-center text-sm font-semibold text-[#080b10] no-underline md:mt-0 md:ml-3"
            download
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
