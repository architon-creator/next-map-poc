"use client";

import { type FormEvent, useState } from "react";

export default function UpdateGatePage() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("Updating…");
    try {
      const res = await fetch("/api/update-gate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      setMessage((await res.json()).message);
    } catch {
      setMessage("Update failed. Try again.");
    }
    setBusy(false);
  }

  const field = { display: "block", width: "100%", padding: 10, marginTop: 4, boxSizing: "border-box" } as const;

  return (
    <main style={{ maxWidth: 360, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 20 }}>Update terminal and gate</h1>
      <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
        <label>Terminal<input name="terminal" required maxLength={5} style={field} /></label>
        <label>Gate<input name="gate" required maxLength={5} style={field} /></label>
        <label>Secret<input name="secret" type="password" required style={field} /></label>
        <button type="submit" disabled={busy} style={{ padding: 12 }}>Update pass</button>
      </form>
      <p aria-live="polite">{message}</p>
    </main>
  );
}
