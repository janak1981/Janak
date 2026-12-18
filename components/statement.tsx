"use client";

import { Fragment, useState } from "react";
import type { StatementNote } from "@/lib/content";

export function Statement({ text, notes }: { text: string; notes: StatementNote[] }) {
  const parts = text.split(/\[([^\]]+)\]/);
  const noteFor = (phrase: string) =>
    notes.find((note) => note.phrase.trim().toLowerCase() === phrase.trim().toLowerCase() && note.text.trim());
  const phrases = parts.filter((part, index) => index % 2 === 1 && noteFor(part));
  const [active, setActive] = useState(phrases.at(-1) ?? "");
  const activeNote = noteFor(active);

  return (
    <div className="statement">
      <div className="statement-main">
        <p className="statement-text">
          {parts.map((part, index) =>
            index % 2 === 1 && noteFor(part) ? (
              <button key={index} type="button" aria-pressed={part === active} onClick={() => setActive(part)}>
                {part}
              </button>
            ) : (
              <Fragment key={index}>{part}</Fragment>
            ),
          )}
        </p>
        {phrases.length > 0 && <p className="statement-hint">Select an underlined phrase to read the note.</p>}
      </div>
      {activeNote && (
        <aside className="statement-note" aria-live="polite">
          <p className="statement-note-title"><mark>{activeNote.phrase}</mark></p>
          <p>{activeNote.text}</p>
        </aside>
      )}
    </div>
  );
}
