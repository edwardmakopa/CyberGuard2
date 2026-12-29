import Link from "next/link";
import { BarChart3, BookOpen, ClipboardCheck, LayoutDashboard, Settings2, ShieldCheck } from "lucide-react";
import { requireSession } from "@/lib/session";

export default async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await requireSession();
  return <div className="app-layout"><aside className="side-rail"><div className="rail-label">Student route</div><Link className="rail-link active" href="/dashboard"><LayoutDashboard size={16} /> Overview</Link><Link className="rail-link" href="/learn"><BookOpen size={16} /> Learn</Link><Link className="rail-link" href="/assessment"><ClipboardCheck size={16} /> Assessments</Link><div className="rail-label">Research console</div><Link className="rail-link" href="/admin"><BarChart3 size={16} /> Admin overview</Link><Link className="rail-link" href="/admin/analytics"><BarChart3 size={16} /> Analytics</Link><Link className="rail-link" href="/admin/content"><Settings2 size={16} /> Content</Link><div style={{ marginTop:"auto", padding:"22px 10px 0", color:"var(--muted)", fontSize:11, lineHeight:1.5 }}><ShieldCheck size={16} style={{ color:"var(--green-dark)" }} /><br />Signed in as<br /><strong style={{ color:"var(--ink)" }}>{session.user.name}</strong></div></aside><main className="app-main">{children}</main></div>;
}
