import Link from "next/link";
import { getPortfolioContent } from "@/lib/supabase";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Statement } from "@/components/statement";
import { EntryList } from "@/components/entry-list";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { settings, pages, home } = await getPortfolioContent();
  const cvPage = pages.find((page) => page.slug === "cv" && page.entries.length > 0);
  const experience = pages.find((page) => page.slug === "experience");
  const themes = home.researchThemes.split(",").map((theme) => theme.trim()).filter(Boolean);

  return (
    <div className="site">
      <SiteHeader settings={settings} pages={pages} />
      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <h1>{home.headline}</h1>
            {home.tagline && <p>{home.tagline}</p>}
          </div>
          {home.portraitUrl && (
            // The address is typed in by the site owner and can be on any host.
            <img className="hero-portrait" src={home.portraitUrl} alt={`Portrait of ${settings.name}`} />
          )}
        </section>

        <section className="band-pale" aria-label="About">
          <div className="wrap">
            <Statement text={home.statement} notes={home.notes} />
            {settings.introduction && (
              <details className="biography">
                <summary>Read the full biography</summary>
                <p>{settings.introduction}</p>
              </details>
            )}
          </div>
        </section>

        {home.researchHeading && (
          <section className="band-pine">
            <div className="wrap">
              <h2 className="research-heading">{home.researchHeading}</h2>
              <div className="research-body">
                <p>{home.researchText}</p>
                {themes.length > 0 && <ul>{themes.map((theme) => <li key={theme}>{theme}</li>)}</ul>}
              </div>
            </div>
          </section>
        )}

        {experience && experience.entries.length > 0 && (
          <section className="wrap section">
            <h2>{home.experienceHeading}</h2>
            <EntryList entries={experience.entries} level={3} />
            {cvPage && <Link className="solid-link" href={`/${cvPage.slug}`}>See the full CV</Link>}
          </section>
        )}

        {settings.about && (
          <section className="band-pale">
            <div className="wrap">
              <h2 className="about-heading">{home.aboutHeading}</h2>
              <p className="about-text">{settings.about}</p>
            </div>
          </section>
        )}
      </main>
      <SiteFooter settings={settings} heading={home.contactHeading} />
    </div>
  );
}
