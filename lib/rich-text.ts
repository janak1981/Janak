const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Formatted text is saved as HTML by the editor. Text saved before formatting
 * existed is plain, so it is turned into paragraphs here.
 */
export function toHtml(value: string) {
  if (/^\s*<(p|h3|h4|ul|ol|blockquote)\b/.test(value)) return value;
  return value
    .split(/\n\s*\n/)
    .filter((paragraph) => paragraph.trim())
    .map((paragraph) => `<p>${escape(paragraph.trim()).replace(/\n/g, "<br>")}</p>`)
    .join("");
}
