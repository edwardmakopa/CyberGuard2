import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export default function SignUpPage() { return <main className="container"><div className="form-card"><div className="kicker">NRC pilot / 18+</div><h1 className="display">Open a private route.</h1><p className="muted" style={{ lineHeight:1.6 }}>Use an email you can verify. The platform stores a pseudonymised participant code for research analysis and never asks for real account credentials.</p><AuthForm mode="sign-up" /><p className="muted" style={{ marginTop:18, fontSize:13 }}>Already registered? <Link href="/sign-in" style={{ color:"var(--green-dark)", fontWeight:700 }}>Sign in</Link></p></div></main>; }
