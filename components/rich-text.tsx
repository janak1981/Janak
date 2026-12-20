import sanitizeHtml from "sanitize-html";
import { toHtml } from "@/lib/rich-text";

const options: sanitizeHtml.IOptions = {
  allowedTags: ["p", "br", "h3", "h4", "strong", "em", "u", "s", "a", "ul", "ol", "li", "blockquote", "span"],
  allowedAttributes: { a: ["href", "target", "rel"], "*": ["style"], ol: ["start"] },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedStyles: {
    "*": {
      "text-align": [/^(left|center|right|justify)$/],
      "font-family": [/^["'\w\s,-]{1,120}$/],
      // Larger sizes chosen in earlier versions are dropped.
      "font-size": [/^(9|1[0-3])pt$/, /^0\.\d+em$/],
      color: [/^#[0-9a-f]{6}$/i, /^rgb\(\d{1,3}, ?\d{1,3}, ?\d{1,3}\)$/],
    },
  },
  transformTags: { a: sanitizeHtml.simpleTransform("a", { rel: "noreferrer", target: "_blank" }) },
};

/** Server component: only the formatting listed above ever reaches the page. */
export function RichText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`rich ${className}`.trim()} dangerouslySetInnerHTML={{ __html: sanitizeHtml(toHtml(text), options) }} />
  );
}
