import { useLayoutEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { navigation, profile } from "../data/site-content.json";
import { jumpToSection, navigationScrollBehavior } from "../lib/navigation-scroll";

export function Layout() {
  const { pathname } = useLocation();
  const header = useRef<HTMLElement>(null);
  // The home page opens over the film, so its built HTML starts that way too.
  const [surface, setSurface] = useState<string | undefined>("reel");

  useLayoutEffect(() => {
    if (pathname !== "/") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-surface]"));
    const syncSurface = () => {
      const edge = header.current?.offsetHeight ?? 56;
      const section = sections.find((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= edge && bottom > edge;
      });
      setSurface(section?.dataset.navSurface);
    };
    syncSurface();
    window.addEventListener("scroll", syncSurface, { passive: true });
    window.addEventListener("resize", syncSurface);
    return () => {
      window.removeEventListener("scroll", syncSurface);
      window.removeEventListener("resize", syncSurface);
    };
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
      {/* paper grain */}
      <div
        className="pointer-events-none fixed inset-0 z-[5] opacity-[0.05] mix-blend-multiply"
        aria-hidden
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
        }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-accent-foreground"
      >
        {navigation.skipToMain}
      </a>

      <header ref={header} data-surface={pathname === "/" ? surface : undefined} className="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
        <div className="page-frame flex h-14 items-center justify-between gap-2 sm:gap-4">
          <Link
            to="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: navigationScrollBehavior() });
              }
            }}
            className="inline-flex min-h-11 min-w-0 items-center font-medium leading-tight text-foreground"
          >
            {profile.displayName}
          </Link>

          <nav className="flex shrink-0 items-center gap-2 sm:gap-6">
            {navigation.sections.map((item) => (
              <Link
                key={item.target}
                to={`/#${item.target}`}
                onClick={(e) => jumpToSection(e, item.target)}
                className={`min-h-11 items-center text-sm text-muted-foreground hover:text-accent ${item.target === "work" ? "inline-flex" : "hidden md:inline-flex"}`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/cv" className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-accent">
              {navigation.cv}
            </Link>
            <Link to="/#contact" onClick={(e) => jumpToSection(e, "contact")} className="action-link">
              {navigation.contact}
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10 w-full outline-none">
        <Outlet />
      </main>
    </div>
  );
}
