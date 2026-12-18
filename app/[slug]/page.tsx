import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPortfolioContent } from "@/lib/storage";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { designStyle } from "@/lib/design";
import { EntryList } from "@/components/entry-list";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { pages, settings } = await getPortfolioContent();
  const page = pages.find((item) => item.slug === slug);
  return page ? { title: `${page.title} | ${settings.name}`, description: page.description } : {};
}

export default async function ContentPage({ params }: Props) {
  const { slug } = await params;
  const { settings, pages, home, design } = await getPortfolioContent();
  const page = pages.find((item) => item.slug === slug);
  if (!page) notFound();
  // The CV also lists the roles kept on the Experience page, so they are
  // only ever typed in once.
  const experience = slug === "cv" ? pages.find((item) => item.slug === "experience") : undefined;

  return (
    <div className="site" style={designStyle(design)}>
      <SiteHeader settings={settings} pages={pages} currentSlug={slug} />
      <main className="wrap inner-page">
        <h1>{page.title}</h1>
        <p className="inner-intro">{page.description}</p>
        {page.entries.length > 0 ? (
          <div className={`entries-${page.kind}`}><EntryList entries={page.entries} /></div>
        ) : (
          <p>Nothing has been added here yet. Please check back soon.</p>
        )}
        {experience && experience.entries.length > 0 && (
          <section className="inner-section">
            <h2>{experience.title}</h2>
            <EntryList entries={experience.entries} level={3} />
          </section>
        )}
      </main>
      <SiteFooter settings={settings} heading={home.contactHeading} />
    </div>
  );
}
