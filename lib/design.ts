export const fonts = {
  // Cardo has no Nepali letters, so Martel supplies them.
  cardo: { label: "Cardo", stack: "Cardo, Martel, serif" },
  anek: { label: "Anek Latin", stack: '"Anek Latin Variable", "Segoe UI", sans-serif' },
  mukta: { label: "Mukta (English and Nepali)", stack: "Mukta, sans-serif" },
  source: { label: "Source Sans", stack: '"Source Sans 3 Variable", sans-serif' },
  martel: { label: "Martel (English and Nepali)", stack: "Martel, serif" },
  lora: { label: "Lora", stack: '"Lora Variable", serif' },
  sourceSerif: { label: "Source Serif", stack: '"Source Serif 4 Variable", serif' },
} as const;

/** Each set is checked together, so any choice stays readable. */
export const palettes = {
  pine: { label: "Pine and marigold", main: "#1f4d3f", ink: "#10291f", pale: "#e9f0eb", rule: "#b9cbc1", accent: "#f5bc3a", underline: "#d99a0b" },
  indigo: { label: "Indigo and apricot", main: "#2b3a7a", ink: "#141b3d", pale: "#eceef7", rule: "#c0c6df", accent: "#f7b58c", underline: "#2b3a7a" },
  maroon: { label: "Maroon and mint", main: "#7a2436", ink: "#33101a", pale: "#f7ecee", rule: "#dfc3c9", accent: "#a9d3c8", underline: "#7a2436" },
  ocean: { label: "Ocean and blush", main: "#0b5567", ink: "#0a2a33", pale: "#e6f1f3", rule: "#b5cdd3", accent: "#ffd0c2", underline: "#0b5567" },
  charcoal: { label: "Charcoal and sky", main: "#333a40", ink: "#16191c", pale: "#eff1f2", rule: "#c6cbcf", accent: "#9fd0f0", underline: "#333a40" },
} as const;

/** Sizes in points, as in Word. Only the menu, at 14, is larger than 13. */
export const textSizes = {
  "10": { label: "10", value: "10pt" },
  "11": { label: "11", value: "11pt" },
  "12": { label: "12", value: "12pt" },
  "13": { label: "13", value: "13pt" },
} as const;

export const lineSpacings = {
  compact: { label: "Compact", value: "1.55" },
  normal: { label: "Normal", value: "1.8" },
  open: { label: "Open", value: "2.05" },
} as const;

export const paragraphSpacings = {
  small: { label: "Small", value: ".5em" },
  normal: { label: "Normal", value: "1em" },
  large: { label: "Large", value: "1.6em" },
} as const;

export const alignments = {
  left: { label: "Left", value: "left" },
  justify: { label: "Justified (even on both sides)", value: "justify" },
} as const;

export type SiteDesign = {
  headingFont: keyof typeof fonts;
  bodyFont: keyof typeof fonts;
  headingSize: keyof typeof textSizes;
  palette: keyof typeof palettes;
  textSize: keyof typeof textSizes;
  lineSpacing: keyof typeof lineSpacings;
  paragraphSpacing: keyof typeof paragraphSpacings;
  alignment: keyof typeof alignments;
};

export const defaultDesign: SiteDesign = {
  headingFont: "cardo",
  bodyFont: "cardo",
  headingSize: "13",
  palette: "pine",
  textSize: "12",
  lineSpacing: "normal",
  paragraphSpacing: "normal",
  alignment: "left",
};

const choices = {
  headingFont: fonts,
  bodyFont: fonts,
  headingSize: textSizes,
  palette: palettes,
  textSize: textSizes,
  lineSpacing: lineSpacings,
  paragraphSpacing: paragraphSpacings,
  alignment: alignments,
};

export function completeDesign(saved: unknown): SiteDesign {
  const given = { ...(saved && typeof saved === "object" ? saved : {}) } as Record<string, unknown>;
  // Designs saved before sizes had numbers move to the new fonts and sizes.
  // Their colours and spacing are kept.
  if (!("headingSize" in given)) {
    delete given.headingFont;
    delete given.bodyFont;
  }
  return Object.fromEntries(
    Object.entries(defaultDesign).map(([key, fallback]) => {
      const value = given[key];
      const allowed = choices[key as keyof SiteDesign];
      return [key, typeof value === "string" && Object.hasOwn(allowed, value) ? value : fallback];
    }),
  ) as SiteDesign;
}

/** The custom properties that app/site.css reads. */
export function designStyle(design: SiteDesign) {
  const colors = palettes[design.palette];
  return {
    "--sans": fonts[design.headingFont].stack,
    "--serif": fonts[design.bodyFont].stack,
    "--pine": colors.main,
    "--deep": colors.ink,
    "--pale": colors.pale,
    "--rule": colors.rule,
    "--marigold": colors.accent,
    "--underline": colors.underline,
    "--heading-size": textSizes[design.headingSize].value,
    "--text-size": textSizes[design.textSize].value,
    "--leading": lineSpacings[design.lineSpacing].value,
    "--paragraph-gap": paragraphSpacings[design.paragraphSpacing].value,
    "--text-align": alignments[design.alignment].value,
  } as React.CSSProperties;
}
