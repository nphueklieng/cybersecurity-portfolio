import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="py-16">
      <h1 className="text-3xl">Page not found</h1>
      <p className="mt-3 text-[var(--color-muted)]">That URL isn’t part of this site.</p>
      <Link
        to="/"
        className="mt-6 inline-block text-sm text-[var(--color-accent)] no-underline hover:underline"
      >
        Back to work
      </Link>
    </div>
  );
}
