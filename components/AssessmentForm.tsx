"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const questions = [
  { prompt: "A message says your account will close in 20 minutes and includes a login link. What is the safest first move?", options: ["Open the link quickly", "Open the official service independently and verify", "Reply with your password", "Forward it to friends"] },
  { prompt: "Which password practice is strongest?", options: ["Reuse one complex password", "Use a unique passphrase and MFA", "Change one password weekly", "Store passwords in a public note"] },
  { prompt: "Someone asks for your mobile-money PIN to process a refund. What do you do?", options: ["Share it privately", "Share only part of it", "Refuse and contact the provider through an official channel", "Use it once then change it"] },
  { prompt: "On a shared computer, what should you do before leaving?", options: ["Leave the tab open", "Save your password", "Sign out and remove downloads", "Disable browser warnings"] },
  { prompt: "You entered a password on a suspicious page. What is a useful response?", options: ["Wait and see", "Change it from a trusted device and report", "Send it to ICT", "Post about it publicly"] },
];

export default function AssessmentForm() {
  const router = useRouter(); const params = useSearchParams();
  const type = (params.get("type") || "PRE").toUpperCase() as "PRE" | "POST" | "RETENTION";
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1)); const [submitted, setSubmitted] = useState(false); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const setAnswer = (index: number, value: number) => setAnswers((current) => current.map((item, i) => i === index ? value : item));
  async function submit() { if (answers.includes(-1)) { setError("Answer every question before submitting."); return; } setBusy(true); const response = await fetch("/api/assessments", { method:"POST", headers:{ "content-type":"application/json" }, body:JSON.stringify({ type, answers, total:questions.length }) }); const data = await response.json().catch(() => ({})); setBusy(false); if (!response.ok) { setError(data.error || "Could not save this assessment."); return; } setSubmitted(true); }
  if (submitted) return <div className="panel"><div className="kicker">Checkpoint saved</div><h2 className="display" style={{ fontSize:36 }}>Your response is on the route.</h2><p className="muted" style={{ lineHeight:1.6 }}>This result is private to your participant record and will be reported only in aggregate. Keep learning, then return for the next measurement.</p><button className="btn btn-primary" onClick={() => router.push("/dashboard")}>Back to dashboard</button></div>;
  return <div className="panel form-stack"><div className="alert">This is a knowledge check, not a test of your worth. Choose the safest response you would take in real life.</div>{questions.map((question, index) => <fieldset key={question.prompt} style={{ border:0, padding:0, margin:0 }}><legend style={{ fontWeight:700, lineHeight:1.5, marginBottom:10 }}>{String(index + 1).padStart(2,"0")} / {question.prompt}</legend><div className="choice-list" style={{ margin:0 }}>{question.options.map((option, choice) => <label className="choice" style={{ color:"var(--ink)", borderColor:"var(--line)" }} key={option}><input type="radio" name={`question-${index}`} checked={answers[index] === choice} onChange={() => setAnswer(index, choice)} /> <span>{option}</span></label>)}</div></fieldset>)}{error && <div className="alert">{error}</div>}<button className="btn btn-accent" onClick={submit} disabled={busy}>{busy ? "Saving…" : `Submit ${type.toLowerCase()} assessment`}</button></div>;
}
