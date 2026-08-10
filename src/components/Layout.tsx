import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { ScrollToTop } from "./ScrollToTop";

export function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="top-light" aria-hidden="true" />
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-3 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1 pt-[60px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
