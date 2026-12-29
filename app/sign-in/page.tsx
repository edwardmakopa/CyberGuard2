import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export default function SignInPage() { return <main className="container"><div className="form-card"><div className="kicker">Participant access</div><h1 className="display">Return to your route.</h1><p className="muted" style={{ lineHeight:1.6 }}>Sign in to keep your learning progress and research assessments connected to your participant record.</p><AuthForm mode="sign-in" /><p className="muted" style={{ marginTop:18, fontSize:13 }}>New to cyberguardNRC? <Link href="/sign-up" style={{ color:"var(--green-dark)", fontWeight:700 }}>Create an account</Link></p></div></main>; }
