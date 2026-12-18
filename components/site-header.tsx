import Link from "next/link";
import type { PortfolioPage, PortfolioSettings } from "@/lib/content";

export function SiteHeader({
  settings,
  pages,
  currentSlug,
}: {
  settings: PortfolioSettings;
  pages: PortfolioPage[];
  currentSlug?: string;
}) {
  // A page joins the menu once it has something to read.
  const visiblePages = pages.filter((page) => page.entries.length > 0);
  return (
    <header className="site-header wrap">
      <Link className="site-name" href="/">{settings.name}</Link>
      <nav aria-label="Main navigation">
        {visiblePages.map((page) => (
          <Link key={page.id} href={`/${page.slug}`} aria-current={page.slug === currentSlug ? "page" : undefined}>
            {page.navLabel}
          </Link>
        ))}
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
