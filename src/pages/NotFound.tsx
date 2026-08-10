import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function NotFound() {
  useDocumentTitle("Not found");

  return (
    <div className="page-section max-w-2xl py-16 sm:py-24">
      <p className="font-mono text-xs tracking-[0.14em] text-[#555] uppercase">404</p>
      <h1 className="font-display mt-4 text-3xl font-light tracking-tight text-[#e8e8e8] sm:text-4xl">
        Nothing here
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-[#888]">
        That page does not exist on this site.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center border border-[rgba(255,255,255,0.07)] px-4 py-2 text-sm text-[#888] no-underline transition-colors hover:border-[rgba(255,255,255,0.14)] hover:text-[#e8e8e8]"
      >
        Back home
      </Link>
    </div>
  );
}
