import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPortfolioContent } from "@/lib/storage";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { designStyle } from "@/lib/design";
import { EntryList } from "@/components/entry-list";
import { RichText } from "@/components/rich-text";
import type { PortfolioEntry } from "@/lib/content";

export const dynamic = "force-dynamic";

/** Splits entries wherever a new section heading starts. */
function groupBySection(entries: PortfolioEntry[]) {
  const groups: { section: string; entries: PortfolioEntry[] }[] = [];
  for (const entry of entries) {
    const section = entry.section?.trim() ?? "";
    const current = groups.at(-1);
    if (current && (!section || section === current.section)) current.entries.push(entry);
    else groups.push({ section, entries: [entry] });
  }
  return groups;
}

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
  // only ever typed in once. Roles the CV already covers are skipped.
  const experience = slug === "cv" ? pages.find((item) => item.slug === "experience") : undefined;
  // The biography is edited with the home page and shown here as well.
  const biography = page.id === "introduction" ? settings.introduction : "";
  const groups = groupBySection(page.entries);
  const otherRoles = experience?.entries.filter(
    (role) => !page.entries.some((entry) => entry.title.includes(role.title)),
  );
  const listsExperience = groups.some((group) => group.section === experience?.title);

  return (
    <div className="site" style={designStyle(design)}>
      <SiteHeader settings={settings} pages={pages} currentSlug={slug} />
      <main className="wrap inner-page">
        <h1>{page.title}</h1>
        <p className="inner-intro">{page.description}</p>
        {biography && (
          <div className="introduction">
            {/* A portrait chosen in the admin replaces this one. */}
            <img src={home.portraitUrl || "/janak-bc.jpg"} alt={`Portrait of ${settings.name}`} />
            <RichText text={biography} />
          </div>
        )}
        {page.entries.length > 0 ? (
          groups.map((group, index) => (
            <section key={index} className={`entries-${page.kind}${group.section ? " inner-section" : ""}`}>
              {group.section && <h2>{group.section}</h2>}
              <EntryList entries={group.entries} level={group.section ? 3 : 2} />
            </section>
          ))
        ) : !biography && (
          <p>Nothing has been added here yet. Please check back soon.</p>
        )}
        {experience && otherRoles && otherRoles.length > 0 && (
          <section className="inner-section">
            <h2>{listsExperience ? "Other experience" : experience.title}</h2>
            <EntryList entries={otherRoles} level={3} />
          </section>
        )}
      </main>
      <SiteFooter settings={settings} heading={home.contactHeading} />
    </div>
  );
}
