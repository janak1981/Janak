"use client";

import { useState } from "react";

/** Shrinks a photo in the browser so phone pictures upload quickly. */
async function shrink(file: File) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable.");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The photo could not be prepared."))), "image/jpeg", 0.86),
  );
}

export function PortraitField({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setMessage("Uploading…");
    try {
      const response = await fetch("/api/admin/photo", { method: "POST", body: await shrink(file) });
      const result = (await response.json()) as { url?: string; error?: string };
      if (result.url) {
        onChange(result.url);
        setMessage("Photo uploaded. Save changes to show it on your site.");
      } else setMessage(result.error ?? "The photo could not be uploaded.");
    } catch {
      setMessage("That photo couldn’t be read. Try a JPG or PNG.");
    }
    setBusy(false);
  }

  return (
    <div className="full-field portrait-field">
      {value && <img src={value} alt="Current portrait" />}
      <div>
        <label htmlFor="portrait">Portrait photo (optional)</label>
        <input id="portrait" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={(event) => void upload(event)} />
        {value && <button type="button" className="small-add" onClick={() => { onChange(""); setMessage("Photo removed. Save changes to update your site."); }}>Remove photo</button>}
        <p role="status">{message}</p>
      </div>
    </div>
  );
}
