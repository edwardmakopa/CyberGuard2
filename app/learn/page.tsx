import Link from "next/link";
import AppShell from "@/components/AppShell";
import { getPublishedModules } from "@/lib/data";

export default async function LearnPage() {
  const modules = await getPublishedModules();
  return <AppShell><div className="page-head"><div><div className="kicker">Training library</div><h1 className="display">Six everyday moves.</h1></div><p>Read each field note, make a safe choice in the scenario, and use the quiz to check your reflex. You can return to any completed module.</p></div><div className="module-grid">{modules.map((module, index) => <Link href={`/learn/${module.slug}`} className="module-card" key={module.id}><div><div className="module-top"><span className="module-icon">0{index + 1}</span><span className="chip">{module.category}</span></div><h3>{module.title}</h3><p>{module.description}</p></div><div className="module-foot"><span>{module.durationMin} min / {module.lessons.length} lessons</span><span>Open module →</span></div></Link>)}</div><div className="panel" style={{ marginTop:14 }}><div className="kicker">Safety boundary</div><p className="muted" style={{ lineHeight:1.65 }}>This platform teaches recognition and reporting. Never enter a real password, PIN, bank detail, or external account credential into a training scenario.</p></div></AppShell>;
}
