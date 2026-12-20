import Link from "next/link";
import { getPortfolioContent } from "@/lib/storage";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Statement } from "@/components/statement";
import { RichText } from "@/components/rich-text";
import { designStyle } from "@/lib/design";
import { EntryList } from "@/components/entry-list";
import { thoughtForTheDay } from "@/lib/thoughts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { settings, pages, home, design } = await getPortfolioContent();
  const cvPage = pages.find((page) => page.slug === "cv" && page.entries.length > 0);
  const experience = pages.find((page) => page.slug === "experience");
  const thought = thoughtForTheDay();
  const themes = home.researchThemes.split(",").map((theme) => theme.trim()).filter(Boolean);

  return (
    <div className="site" style={designStyle(design)}>
      <SiteHeader pages={pages} />
      <main>
        <section className="thought wrap" aria-labelledby="thought-heading">
          <h2 id="thought-heading">Thought for the day</h2>
          <p>{thought.date}</p>
          <blockquote>“{thought.text}”</blockquote>
          <p><strong>{thought.author}</strong>, {thought.role}</p>
          <p>From <cite>{thought.work}</cite></p>
        </section>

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
            <Statement text={home.statement} notes={home.notes.map((note) => ({ phrase: note.phrase, body: note.text.trim() ? <RichText text={note.text} /> : null }))} />
            {settings.introduction && (
              <details className="biography">
                <summary>Read the full biography</summary>
                <RichText text={settings.introduction} />
              </details>
            )}
          </div>
        </section>

        {home.researchHeading && (
          <section className="band-pine">
            <div className="wrap">
              <h2 className="research-heading">{home.researchHeading}</h2>
              <div className="research-body">
                <RichText text={home.researchText} />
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
              <RichText className="about-text" text={settings.about} />
            </div>
          </section>
        )}
      </main>
      <SiteFooter settings={settings} heading={home.contactHeading} />
    </div>
  );
}
