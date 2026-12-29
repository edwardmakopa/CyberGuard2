import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({ isPublished: z.boolean() });
export async function PATCH(request: Request, { params }: { params: Promise<{ id:string }> }) { const session = await getSession(); if (!session) return NextResponse.json({ error:"Authentication required" }, { status:401 }); const actor = await prisma.user.findUnique({ where:{ id:session.user.id } }); if (!actor || actor.role !== "ADMIN") return NextResponse.json({ error:"Admin access required" }, { status:403 }); const limited = await rateLimit(`admin:${actor.id}`, 60, 60); if (!limited.success) return NextResponse.json({ error:"Too many requests" }, { status:429 }); const body = schema.safeParse(await request.json().catch(() => null)); if (!body.success) return NextResponse.json({ error:"Invalid payload" }, { status:400 }); const { id } = await params; const module = await prisma.trainingModule.update({ where:{ id }, data:{ isPublished:body.data.isPublished } }); await prisma.auditLog.create({ data:{ userId:actor.id, action:"MODULE_VISIBILITY_UPDATED", metadata:{ moduleId:id, isPublished:body.data.isPublished } } }); return NextResponse.json({ ok:true, module }); }
