"use client";

import { useId } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyleKit } from "@tiptap/extension-text-style";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Link2,
  List,
  ListOrdered,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { fonts } from "@/lib/design";
import { toHtml } from "@/lib/rich-text";

// In points, as in Word. 13 is the largest size used on the site.
const sizes = [
  ["", "Site size"],
  ["9pt", "9"],
  ["10pt", "10"],
  ["11pt", "11"],
  ["12pt", "12"],
  ["13pt", "13"],
];

// Every colour here is readable on the white and pale parts of the site.
const colors = [
  ["", "Normal colour"],
  ["#1f4d3f", "Green"],
  ["#1d4e89", "Blue"],
  ["#9b2c1c", "Red"],
  ["#7a4b00", "Brown"],
  ["#6b2d73", "Purple"],
  ["#505a54", "Grey"],
];

// Browsers hand saved colours back as rgb(), which the menu needs as hex.
function toHex(color: string) {
  const parts = /^rgb\((\d+), ?(\d+), ?(\d+)\)$/.exec(color);
  return parts ? `#${parts.slice(1).map((part) => Number(part).toString(16).padStart(2, "0")).join("")}` : color;
}

export function RichEditor({
  label,
  hint,
  value,
  onChange,
  onDarkBackground = false,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  onDarkBackground?: boolean;
}) {
  const id = useId();
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [3, 4] },
        code: false,
        codeBlock: false,
        horizontalRule: false,
        link: { openOnClick: false, defaultProtocol: "https", protocols: ["http", "https", "mailto", "tel"] },
      }),
      TextStyleKit.configure({ backgroundColor: false, lineHeight: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content: toHtml(value),
    editorProps: { attributes: { "aria-labelledby": id, class: "rich rich-editor-text", role: "textbox", "aria-multiline": "true" } },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  return (
    <div className="full-field rich-field">
      <span className="rich-label" id={id}>{label}</span>
      <div className="rich-editor">
        {editor && <Toolbar editor={editor} label={label} showColors={!onDarkBackground} />}
        <EditorContent editor={editor} />
      </div>
      {hint && <small className="field-hint">{hint}</small>}
    </div>
  );
}

function Toolbar({ editor, label, showColors }: { editor: Editor; label: string; showColors: boolean }) {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => {
      const style = editor.getAttributes("textStyle");
      return {
        block: editor.isActive("heading", { level: 3 }) ? "h3" : editor.isActive("heading", { level: 4 }) ? "h4" : editor.isActive("blockquote") ? "quote" : "p",
        font: Object.values(fonts).find((font) => font.stack === style.fontFamily)?.stack ?? "",
        size: (style.fontSize as string | undefined) ?? "",
        color: toHex((style.color as string | undefined) ?? ""),
        bold: editor.isActive("bold"),
        italic: editor.isActive("italic"),
        underline: editor.isActive("underline"),
        strike: editor.isActive("strike"),
        bullets: editor.isActive("bulletList"),
        numbers: editor.isActive("orderedList"),
        link: editor.isActive("link"),
        align: ["left", "center", "right", "justify"].find((textAlign) => editor.isActive({ textAlign })) ?? "",
        canUndo: editor.can().undo(),
        canRedo: editor.can().redo(),
      };
    },
  });
  const run = () => editor.chain().focus();

  function setBlock(block: string) {
    const chain = run();
    if (editor.isActive("blockquote") && block !== "quote") chain.lift("blockquote");
    if (block === "h3") chain.setHeading({ level: 3 });
    else if (block === "h4") chain.setHeading({ level: 4 });
    else chain.setParagraph();
    if (block === "quote" && !editor.isActive("blockquote")) chain.setBlockquote();
    chain.run();
  }

  function setLink() {
    const current = (editor.getAttributes("link").href as string | undefined) ?? "";
    const answer = window.prompt("Web address for this link. Leave it empty to remove the link.", current || "https://");
    if (answer === null) return;
    const address = answer.trim();
    if (!address || address === "https://") {
      run().extendMarkRange("link").unsetLink().run();
      return;
    }
    const href = /^(https?:|mailto:|tel:)/i.test(address) ? address : address.includes("@") ? `mailto:${address}` : `https://${address}`;
    if (editor.state.selection.empty && !current) run().insertContent({ type: "text", text: address, marks: [{ type: "link", attrs: { href } }] }).run();
    else run().extendMarkRange("link").setLink({ href }).run();
  }

  const button = (name: string, icon: React.ReactNode, onClick: () => void, pressed?: boolean, disabled = false) => (
    <button type="button" title={name} aria-label={name} aria-pressed={pressed} disabled={disabled} onMouseDown={(event) => event.preventDefault()} onClick={onClick}>
      {icon}
    </button>
  );

  return (
    <div className="rich-toolbar" role="group" aria-label={`Formatting for ${label}`}>
      <select aria-label="Paragraph style" value={state.block} onChange={(event) => setBlock(event.target.value)}>
        <option value="p">Paragraph</option>
        <option value="h3">Heading</option>
        <option value="h4">Small heading</option>
        <option value="quote">Quote</option>
      </select>
      <select aria-label="Font" value={state.font} onChange={(event) => (event.target.value ? run().setFontFamily(event.target.value).run() : run().unsetFontFamily().run())}>
        <option value="">Site font</option>
        {Object.entries(fonts).map(([key, font]) => <option key={key} value={font.stack}>{font.label}</option>)}
      </select>
      <select aria-label="Text size" value={state.size} onChange={(event) => (event.target.value ? run().setFontSize(event.target.value).run() : run().unsetFontSize().run())}>
        {sizes.map(([size, name]) => <option key={name} value={size}>{name}</option>)}
      </select>
      {showColors && (
        <select aria-label="Text colour" value={state.color} onChange={(event) => (event.target.value ? run().setColor(event.target.value).run() : run().unsetColor().run())}>
          {colors.map(([color, name]) => <option key={name} value={color}>{name}</option>)}
        </select>
      )}
      <span className="rich-group">
        {button("Bold", <Bold size={17} />, () => run().toggleBold().run(), state.bold)}
        {button("Italic", <Italic size={17} />, () => run().toggleItalic().run(), state.italic)}
        {button("Underline", <Underline size={17} />, () => run().toggleUnderline().run(), state.underline)}
        {button("Strikethrough", <Strikethrough size={17} />, () => run().toggleStrike().run(), state.strike)}
      </span>
      <span className="rich-group">
        {button("Align left", <AlignLeft size={17} />, () => run().setTextAlign("left").run(), state.align === "left")}
        {button("Centre", <AlignCenter size={17} />, () => run().setTextAlign("center").run(), state.align === "center")}
        {button("Align right", <AlignRight size={17} />, () => run().setTextAlign("right").run(), state.align === "right")}
        {button("Justify", <AlignJustify size={17} />, () => run().setTextAlign("justify").run(), state.align === "justify")}
      </span>
      <span className="rich-group">
        {button("Bulleted list", <List size={17} />, () => run().toggleBulletList().run(), state.bullets)}
        {button("Numbered list", <ListOrdered size={17} />, () => run().toggleOrderedList().run(), state.numbers)}
        {button("Link", <Link2 size={17} />, setLink, state.link)}
      </span>
      <span className="rich-group">
        {button("Clear formatting", <RemoveFormatting size={17} />, () => run().unsetAllMarks().clearNodes().unsetTextAlign().run())}
        {button("Undo", <Undo2 size={17} />, () => run().undo().run(), undefined, !state.canUndo)}
        {button("Redo", <Redo2 size={17} />, () => run().redo().run(), undefined, !state.canRedo)}
      </span>
    </div>
  );
}
