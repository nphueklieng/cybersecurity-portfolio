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
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[color-mix(in_oklab,var(--color-bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <NavLink
          to="/"
          className="font-display text-base font-semibold tracking-tight no-underline"
          onClick={() => setOpen(false)}
        >
          {profile.shortName}
        </NavLink>

        <button
          type="button"
          className="border border-[var(--color-line)] px-3 py-1 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="site-nav"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-3 border-b border-[var(--color-line)] bg-[var(--color-panel)] px-5 py-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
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
                  "text-sm no-underline",
                  isActive ? "text-[var(--color-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={assetUrl("resume.pdf")}
            className="text-sm text-[var(--color-accent)] no-underline hover:underline"
            download
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
