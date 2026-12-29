import Link from "next/link";
import { ArrowRight, BookOpenCheck, ChartNoAxesCombined, LockKeyhole, ShieldCheck } from "lucide-react";

const topics = ["Password hygiene", "Phishing and fake messages", "Social media and mobile money", "Shared computers and public Wi-Fi", "Malware and updates", "Incident reporting"];

export default function HomePage() {
  return <>
    <main>
      <section className="container hero">
        <div>
          <div className="kicker">NRC / LUANAR • field guide 01</div>
          <h1 className="display">Build your everyday security reflex.</h1>
          <p className="hero-copy">cyberguardNRC is a short, practical training system for Natural Resources College students. Learn to spot the pressure tactics behind phishing, scams, weak passwords, and unsafe device habits—then measure what sticks.</p>
          <div className="hero-actions"><Link className="btn btn-accent" href="/sign-up">Start the pilot <ArrowRight size={16} /></Link><Link className="btn btn-ghost" href="/#about">See how it works</Link></div>
          <p className="hero-note">Built for phones, shared devices, and uneven connectivity. No real passwords or financial details are ever requested.</p>
        </div>
        <div className="signal-board" aria-label="cyberguardNRC training signal board">
          <div className="board-top"><span>live learning route</span><span className="board-status"><span className="dot" /> safe to explore</span></div>
          <div className="board-title">Pause. Verify. Protect what matters.</div>
          <div className="board-grid"><div className="board-cell"><strong>06</strong><span>core topics</span></div><div className="board-cell"><strong>15m</strong><span>first route</span></div><div className="board-cell"><strong>01</strong><span>student at a time</span></div></div>
        </div>
      </section>

      <section className="section" id="about"><div className="container"><div className="section-heading"><div><div className="kicker">The route</div><h2 className="display">A useful loop, not a lecture.</h2></div><p>Short lessons, realistic decisions, and a clear dashboard make the system practical for a student schedule and a mobile connection.</p></div><div className="feature-grid"><article className="feature-card"><div className="icon"><BookOpenCheck size={20} /></div><h3>Learn in small moves</h3><p>Each topic is broken into concise explanations, local-feeling scenarios, and a quick knowledge check you can revisit.</p></article><article className="feature-card"><div className="icon"><LockKeyhole size={20} /></div><h3>Practice safely</h3><p>All simulations stay inside the platform. They never ask for a real password, PIN, banking detail, or external login.</p></article><article className="feature-card"><div className="icon"><ChartNoAxesCombined size={20} /></div><h3>See what changed</h3><p>Pre-test, post-test, delayed retention, usability, and acceptance measures are stored for aggregate research analysis.</p></article></div></div></section>

      <section className="section band"><div className="container"><div className="section-heading"><div><div className="kicker">Six signal areas</div><h2 className="display">Know the moves attackers want you to skip.</h2></div><p className="muted">The route follows the NRC concept: practical protection for email, learning portals, social platforms, mobile money, devices, and reporting.</p></div><div className="topic-list">{topics.map((topic, index) => <div className="topic-item" key={topic}><strong>0{index + 1} / {topic}</strong><span>field note ↗</span></div>)}</div></div></section>

      <section className="section"><div className="container panel" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:24, flexWrap:"wrap" }}><div><div className="kicker">Ready when you are</div><h2 className="display" style={{ margin:"12px 0 0", fontSize:36 }}>Take the first baseline check.</h2><p className="muted" style={{ maxWidth:600, lineHeight:1.6 }}>Participation is voluntary and intended for registered NRC students aged 18 or older. Your results are presented in aggregate for the research evaluation.</p></div><Link className="btn btn-primary" href="/sign-up">Create a participant account <ArrowRight size={16} /></Link></div></section>
    </main>
    <footer className="footer"><div className="container" style={{ display:"flex", justifyContent:"space-between", gap:20, flexWrap:"wrap" }}><span>© 2026 cyberguardNRC / research prototype</span><span>Designed for learning, not live testing.</span></div></footer>
  </>;
}
