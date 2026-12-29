import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";

const payloadSchema = z.object({ score: z.number().int().min(0).max(100) });

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  const limited = await rateLimit(`module:${session.user.id}`, 30, 60);
  if (!limited.success) return NextResponse.json({ error: "Too many submissions. Try again shortly." }, { status: 429 });
  const { slug } = await params;
  const body = payloadSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Invalid score" }, { status: 400 });
  const module = await prisma.trainingModule.findUnique({ where: { slug } });
  if (!module) return NextResponse.json({ error: "Module not found" }, { status: 404 });
  const progress = await prisma.moduleProgress.upsert({ where: { userId_moduleId: { userId: session.user.id, moduleId: module.id } }, update: { status: "COMPLETED", score: body.data.score, completedAt: new Date() }, create: { userId: session.user.id, moduleId: module.id, status: "COMPLETED", score: body.data.score, completedAt: new Date() } });
  return NextResponse.json({ ok: true, progress });
}
