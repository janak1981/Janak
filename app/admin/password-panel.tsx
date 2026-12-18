"use client";

import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase-browser";

export function PasswordPanel({ onDone }: { onDone?: () => void }) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function changePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabaseBrowser) return;
    if (password !== confirmation) {
      setMessage("The two passwords don’t match.");
      return;
    }
    setBusy(true);
    setMessage("");
    const { error } = await supabaseBrowser.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setPassword("");
    setConfirmation("");
    setMessage("Password changed. Use it the next time you sign in.");
    onDone?.();
  }

  return (
    <form className="editor-panel" onSubmit={changePassword}>
      <div className="panel-heading"><LockKeyhole size={17} /><div><strong>{onDone ? "Choose a new password" : "Change password"}</strong><span>Use at least 12 characters.</span></div></div>
      <div className="form-grid">
        <label>New password<input type="password" autoComplete="new-password" minLength={12} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
        <label>New password again<input type="password" autoComplete="new-password" minLength={12} required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} /></label>
        <div className="full-field password-actions">
          <button className="button button-dark" disabled={busy}>Change password</button>
          {message && <span role="status">{message}</span>}
        </div>
      </div>
    </form>
  );
}
