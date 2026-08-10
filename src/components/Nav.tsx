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

  const close = () => setOpen(false);

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link to="/" className="site-nav-logo" onClick={close}>
          {profile.shortName.toUpperCase()}
        </Link>

        <button
          type="button"
          className={`site-nav-toggle${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="site-nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-nav-links"
          className={`site-nav-links${open ? " is-open" : ""}`}
          aria-label="Primary"
        >
          {links.map((link) => (
            <Link
              key={link.hash}
              to={{ pathname: "/", hash: link.hash }}
              onClick={close}
              className="site-nav-link"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={assetUrl(profile.resumePath.replace(/^\//, ""))}
            className="site-nav-resume"
            download
            onClick={close}
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
