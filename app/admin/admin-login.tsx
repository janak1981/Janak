"use client";

import { useState } from "react";
import Link from "next/link";

export function AdminLogin({ passwordConfigured, minLength }: { passwordConfigured: boolean; minLength: number }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (response.ok) {
        window.location.assign("/admin");
        return;
      }
      setError(((await response.json()) as { error: string }).error);
    } catch {
      setError("The site didn’t answer. Check your connection and try again.");
    }
    setBusy(false);
  }

  return (
    <main className="simple-screen">
      <h1>Site admin</h1>
      {passwordConfigured ? (
        <form onSubmit={signIn}>
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          {error && <p className="simple-error" role="alert">{error}</p>}
          <button className="button button-dark" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        </form>
      ) : (
        <>
          <p>Choose your admin password in Vercel to turn on sign-in.</p>
          <ol>
            <li>Open this project in Vercel, then Settings, then Environment Variables.</li>
            <li>Add <code>PORTFOLIO_ADMIN_PASSWORD</code> with a password of at least {minLength} characters that you don’t use anywhere else.</li>
            <li>Redeploy the site, then reload this page.</li>
          </ol>
        </>
      )}
      <Link className="simple-back" href="/">View the website</Link>
    </main>
  );
}
