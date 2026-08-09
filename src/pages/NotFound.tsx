import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="animate-fade py-20 text-center">
      <p className="font-mono text-sm text-[var(--color-accent)]">404</p>
      <h1 className="font-display mt-2 text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-[var(--color-muted)]">That route is not part of this portfolio.</p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-md bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[#0b0f14] no-underline"
      >
        Back home
      </Link>
    </div>
  );
}
