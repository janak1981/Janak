import { RichText } from "@/components/rich-text";
import type { PortfolioEntry } from "@/lib/content";

export function EntryList({ entries, level = 2 }: { entries: PortfolioEntry[]; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <ul className="entry-list">
      {entries.map((entry, index) => (
        <li key={index}>
          <Heading>
            {entry.href ? <a href={entry.href} target="_blank" rel="noreferrer">{entry.title}</a> : entry.title}
          </Heading>
          <RichText text={entry.description} />
          {entry.meta && <p className="entry-when">{entry.meta}</p>}
        </li>
      ))}
    </ul>
  );
}
