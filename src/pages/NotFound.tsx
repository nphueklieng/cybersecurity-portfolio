import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="py-12">
      <h1 className="font-display text-3xl font-semibold">Nothing here</h1>
      <p className="mt-3 text-[var(--color-muted)]">That page doesn’t exist on this site.</p>
      <Link to="/" className="mt-6 inline-block text-sm text-[var(--color-accent)] no-underline hover:underline">
        Back home
      </Link>
    </div>
  );
}
