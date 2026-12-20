"use client";

import { Palette, Type } from "lucide-react";
import {
  alignments,
  defaultDesign,
  designStyle,
  fonts,
  lineSpacings,
  palettes,
  paragraphSpacings,
  textSizes,
  type SiteDesign,
} from "@/lib/design";

export function DesignEditor({ design, onChange }: { design: SiteDesign; onChange: (design: SiteDesign) => void }) {
  const select = (field: keyof SiteDesign, label: string, options: Record<string, { label: string }>) => (
    <label>
      {label}
      <select value={design[field]} onChange={(event) => onChange({ ...design, [field]: event.target.value })}>
        {Object.entries(options).map(([key, option]) => <option key={key} value={key}>{option.label}</option>)}
      </select>
    </label>
  );

  return (
    <div className="design-editor">
      <div>
        <div className="editor-panel">
          <div className="panel-heading"><Palette size={17} /><div><strong>Colours</strong><span>Every set is checked so text stays easy to read.</span></div></div>
          <fieldset className="palette-list">
            <legend>Colour set</legend>
            {Object.entries(palettes).map(([key, palette]) => (
              <label key={key}>
                <input type="radio" name="palette" checked={design.palette === key} onChange={() => onChange({ ...design, palette: key as SiteDesign["palette"] })} />
                <span className="palette-swatch" aria-hidden="true">
                  {[palette.main, palette.accent, palette.pale].map((color) => <i key={color} style={{ background: color }} />)}
                </span>
                {palette.label}
              </label>
            ))}
          </fieldset>
        </div>
        <div className="editor-panel">
          <div className="panel-heading"><Type size={17} /><div><strong>Fonts and paragraphs</strong><span>Sizes are in points, as in Word, and apply to the whole site. Text you format yourself keeps its own style.</span></div></div>
          <div className="form-grid">
            {select("headingFont", "Headings and menus font", fonts)}
            {select("bodyFont", "Text font", fonts)}
            {select("headingSize", "Heading size", textSizes)}
            {select("textSize", "Text size", textSizes)}
            {select("lineSpacing", "Space between lines", lineSpacings)}
            {select("paragraphSpacing", "Space between paragraphs", paragraphSpacings)}
            {select("alignment", "Paragraph alignment", alignments)}
          </div>
        </div>
        <button type="button" className="design-reset" onClick={() => onChange(defaultDesign)}>Use the original design</button>
      </div>
      <section className="site design-preview" style={designStyle(design)} aria-label="Preview">
        <div className="design-preview-main">
          <h2>Ideas deserve room to grow.</h2>
          <div className="rich">
            <p>Good teaching helps people think critically and use what they learn in their own lives and communities.</p>
            <p>नेपाली पाठ यस्तो देखिन्छ। This is how a second paragraph follows the first.</p>
          </div>
        </div>
        <div className="design-preview-band"><strong>Research</strong><span>Theological</span></div>
        <div className="design-preview-foot">Let’s start a conversation</div>
      </section>
    </div>
  );
}
