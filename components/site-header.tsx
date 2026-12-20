import Link from "next/link";
import type { PortfolioPage } from "@/lib/content";

export function SiteHeader({
  pages,
  currentSlug,
}: {
  pages: PortfolioPage[];
  currentSlug?: string;
}) {
  const visiblePages = pages.filter((page) => page.inMenu ?? page.entries.length > 0);
  return (
    <header className="site-header wrap">
      <nav aria-label="Main navigation">
        <Link href="/" aria-current={currentSlug ? undefined : "page"}>Home</Link>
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
