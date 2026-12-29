import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  let database = "not_configured";
  try {
    await prisma.$queryRaw`SELECT 1`;
    database = "ok";
  } catch {
    database = "unavailable";
  }
  return NextResponse.json({ ok: true, service: "cyberguardNRC", database, timestamp: new Date().toISOString() });
}
