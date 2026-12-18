"use client";

import { FileText } from "lucide-react";
import type { PortfolioHome } from "@/lib/content";
import { PortraitField } from "./portrait-field";
import { RichEditor } from "./rich-editor";

type TextField = Exclude<keyof PortfolioHome, "notes">;

export function HomeEditor({
  home,
  onChange,
}: {
  home: PortfolioHome;
  onChange: (updates: Partial<PortfolioHome>) => void;
}) {
  const phrases = [...new Set([...home.statement.matchAll(/\[([^\]]+)\]/g)].map((match) => match[1].trim()))];
  const sameAs = (phrase: string) => (note: { phrase: string }) =>
    note.phrase.trim().toLowerCase() === phrase.toLowerCase();

  function setNote(phrase: string, text: string) {
    const exists = home.notes.some(sameAs(phrase));
    onChange({
      notes: exists
        ? home.notes.map((note) => (sameAs(phrase)(note) ? { ...note, text } : note))
        : [...home.notes, { phrase, text }],
    });
  }

  const input = (field: TextField, label: string, hint?: string, full = true) => (
    <label className={full ? "full-field" : undefined}>
      {label}
      <input value={home[field]} onChange={(event) => onChange({ [field]: event.target.value })} />
      {hint && <small className="field-hint">{hint}</small>}
    </label>
  );
  const area = (field: TextField, label: string, rows: number, hint?: string) => (
    <label className="full-field">
      {label}
      <textarea rows={rows} value={home[field]} onChange={(event) => onChange({ [field]: event.target.value })} />
      {hint && <small className="field-hint">{hint}</small>}
    </label>
  );

  return (
    <>
      <div className="editor-panel">
        <div className="panel-heading"><FileText size={17} /><div><strong>Top of the page</strong><span>Headline, short line, and portrait.</span></div></div>
        <div className="form-grid">
          {input("headline", "Headline")}
          {input("tagline", "Short line under the headline")}
          <PortraitField value={home.portraitUrl} onChange={(portraitUrl) => onChange({ portraitUrl })} />
        </div>
      </div>
      <div className="editor-panel">
        <div className="panel-heading"><FileText size={17} /><div><strong>Introduction with notes</strong><span>Visitors select a phrase to read its note.</span></div></div>
        <div className="form-grid">
          {area("statement", "Introduction", 4, "Put [square brackets] around a phrase to give it a note below.")}
          {phrases.map((phrase) => (
            <RichEditor key={phrase} label={`Note for “${phrase}”`} value={home.notes.find(sameAs(phrase))?.text ?? ""} onChange={(text) => setNote(phrase, text)} />
          ))}
        </div>
      </div>
      <div className="editor-panel">
        <div className="panel-heading"><FileText size={17} /><div><strong>Research</strong><span>Clear the question to hide this section.</span></div></div>
        <div className="form-grid">
          {input("researchHeading", "Research question")}
          <RichEditor label="About the research" value={home.researchText} onChange={(researchText) => onChange({ researchText })} onDarkBackground />
          {input("researchThemes", "Themes", "Separate themes with commas.")}
        </div>
      </div>
      <div className="editor-panel">
        <div className="panel-heading"><FileText size={17} /><div><strong>Section headings</strong><span>The roles themselves are edited on the Experience page.</span></div></div>
        <div className="form-grid">
          {input("experienceHeading", "Experience heading")}
          {input("aboutHeading", "Teaching heading")}
          {input("contactHeading", "Contact heading")}
        </div>
      </div>
    </>
  );
}
