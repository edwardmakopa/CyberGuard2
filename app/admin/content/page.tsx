import Link from "next/link";
import AppShell from "@/components/AppShell";
import AdminContentTable from "@/components/AdminContentTable";
import { requireAdmin } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function ContentPage() { await requireAdmin(); const modules = await prisma.trainingModule.findMany({ include: { _count: { select: { scenarios: true, questions: true } } }, orderBy: { order: "asc" } }).catch(() => []); return <AppShell><div className="page-head"><div><div className="kicker">Content management</div><h1 className="display">Keep the field notes current.</h1></div><Link className="btn btn-ghost" href="/admin">Back to admin</Link></div><div className="panel"><div className="panel-title"><h2>Training modules</h2><span className="chip">{modules.length} records</span></div>{modules.length ? <AdminContentTable modules={modules.map((module) => ({ id:module.id, title:module.title, slug:module.slug, category:module.category, isPublished:module.isPublished, scenarios:module._count.scenarios, questions:module._count.questions }))} /> : <div className="alert">No database content yet. Run <code>npm run db:deploy</code> and <code>npm run db:seed</code> after configuring DATABASE_URL.</div>}</div></AppShell>; }
