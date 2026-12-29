import { prisma } from "./prisma";
import { fallbackModules, moduleFromJson, type ModuleCard } from "./content";

export async function getPublishedModules(): Promise<ModuleCard[]> {
  try {
    const rows = await prisma.trainingModule.findMany({ where: { isPublished: true }, include: { scenarios: { orderBy: { order: "asc" } }, questions: { orderBy: { order: "asc" } }, }, orderBy: { order: "asc" } });
    if (!rows.length) return fallbackModules;
    return rows.map((row) => moduleFromJson({ ...row, lessons: row.lessons }));
  } catch {
    return fallbackModules;
  }
}

export async function getModuleBySlug(slug: string) {
  try {
    const row = await prisma.trainingModule.findUnique({ where: { slug }, include: { scenarios: { orderBy: { order: "asc" } }, questions: { orderBy: { order: "asc" } } } });
    if (row) return moduleFromJson({ ...row, lessons: row.lessons });
  } catch {
    // Fall back to local content when the database is not configured yet.
  }
  return fallbackModules.find((item) => item.slug === slug) ?? null;
}
