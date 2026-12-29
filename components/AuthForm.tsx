"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [age, setAge] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setError("");
    if (mode === "sign-up" && (!consent || !age)) { setError("Please confirm that you are 18+ and consent to the research information sheet."); return; }
    setBusy(true);
    const endpoint = mode === "sign-up" ? "/api/auth/sign-up/email" : "/api/auth/sign-in/email";
    const body = mode === "sign-up" ? { name, email, password, callbackURL: "/dashboard" } : { email, password, callbackURL: "/dashboard" };
    const response = await fetch(endpoint, { method:"POST", headers:{ "content-type":"application/json" }, body:JSON.stringify(body) });
    const data = await response.json().catch(() => ({}));
    setBusy(false);
    if (!response.ok) { setError(data.message || data.error?.message || "That did not work. Check your details and try again."); return; }
    if (mode === "sign-up") { setError("Account created. Check your email for a verification link before signing in."); return; }
    router.push("/dashboard"); router.refresh();
  }
  async function google() {
    setBusy(true); setError("");
    const response = await fetch("/api/auth/sign-in/social", { method:"POST", headers:{ "content-type":"application/json" }, body:JSON.stringify({ provider:"google", callbackURL:"/dashboard" }) });
    const data = await response.json().catch(() => ({}));
    if (data.url) window.location.href = data.url; else { setError("Google sign-in is not configured yet. Add the Google OAuth environment variables."); setBusy(false); }
  }
  return <form className="panel form-stack" onSubmit={submit} style={{ marginTop:24 }}>
    {mode === "sign-up" && <div className="field"><label htmlFor="name">Name</label><input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></div>}
    <div className="field"><label htmlFor="email">Email</label><input id="email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
    <div className="field"><label htmlFor="password">Password</label><input id="password" required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" /></div>
    {mode === "sign-up" && <div style={{ display:"grid", gap:9, color:"var(--muted)", fontSize:12, lineHeight:1.45 }}><label><input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} /> I confirm that I am 18 or older.</label><label><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> I have read the information above and consent to voluntary participation in the research evaluation.</label></div>}
    {error && <div className={`alert ${error.startsWith("Account") ? "success" : ""}`}>{error}</div>}
    <button className="btn btn-primary" disabled={busy}>{busy ? "Working…" : mode === "sign-up" ? "Create participant account" : "Sign in"}</button>
    <div style={{ textAlign:"center", color:"var(--muted)", fontSize:12 }}>or</div><button type="button" className="btn btn-ghost" onClick={google} disabled={busy}>Continue with Google</button>
  </form>;
}
