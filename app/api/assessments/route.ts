import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({ type: z.enum(["PRE", "POST", "RETENTION"]), answers: z.array(z.number().int().min(-1).max(3)), total: z.number().int().positive() });
export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  const limited = await rateLimit(`assessment:${session.user.id}`, 8, 300);
  if (!limited.success) return NextResponse.json({ error: "Assessment submissions are limited. Try again later." }, { status: 429 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid assessment submission" }, { status: 400 });
  const score = parsed.data.answers.filter((answer) => answer === 1).length;
  const attempt = await prisma.assessmentAttempt.create({ data: { userId: session.user.id, type: parsed.data.type, score, total: parsed.data.total, answers: parsed.data.answers } });
  if (parsed.data.type === "PRE") await prisma.user.update({ where: { id: session.user.id }, data: { consentAt: new Date() } });
  return NextResponse.json({ ok: true, attempt });
}
