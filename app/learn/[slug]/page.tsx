import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import AppShell from "@/components/AppShell";
import { getModuleBySlug } from "@/lib/data";
import ModuleInteraction from "@/components/ModuleInteraction";

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = await getModuleBySlug(slug);
  if (!module) return <AppShell><div className="panel"><h1 className="display">Module not found.</h1><Link className="btn btn-primary" href="/learn">Back to learning</Link></div></AppShell>;
  return <AppShell><div style={{ marginBottom:20 }}><Link href="/learn" className="muted" style={{ display:"inline-flex", gap:7, alignItems:"center", fontSize:13 }}><ArrowLeft size={14} /> Training library</Link></div><div className="page-head"><div><div className="kicker">{module.category} / field note</div><h1 className="display">{module.title}</h1></div><p>{module.description}<br /><span className="chip" style={{ marginTop:12 }}>{module.durationMin} minute route</span></p></div><div className="lesson-layout"><nav className="lesson-nav">{module.lessons.map((lesson, index) => <a href={`#lesson-${index + 1}`} className={`lesson-nav-item ${index === 0 ? "active" : ""}`} key={lesson.heading}>0{index + 1} / {lesson.heading}</a>)}<a href="#practice" className="lesson-nav-item">04 / practice</a></nav><div><div className="panel" style={{ marginBottom:14 }}><div className="kicker">Before you begin</div><p className="muted" style={{ lineHeight:1.65, marginBottom:0 }}>The strongest security habit is the one you can repeat when busy. Read the route, then choose the response that slows an attacker down without creating new risk.</p></div>{module.lessons.map((lesson, index) => <section className="lesson-block" id={`lesson-${index + 1}`} key={lesson.heading}><div className="kicker">Lesson 0{index + 1}</div><h2>{lesson.heading}</h2><p>{lesson.body}</p><div className="takeaway"><strong>Field takeaway:</strong> {lesson.takeaway}</div></section>)}<ModuleInteraction module={module} /></div></div></AppShell>;
}
