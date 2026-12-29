import { PrismaClient, UserRole } from "@prisma/client";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { fallbackModules } from "../lib/content";

const prisma = new PrismaClient();

async function main() {
  for (const item of fallbackModules) {
    const module = await prisma.trainingModule.upsert({
      where: { slug: item.slug },
      update: { title: item.title, description: item.description, category: item.category, icon: item.icon, order: item.order, durationMin: item.durationMin, isPublished: true, lessons: item.lessons },
      create: { slug: item.slug, title: item.title, description: item.description, category: item.category, icon: item.icon, order: item.order, durationMin: item.durationMin, isPublished: true, lessons: item.lessons },
    });
    await prisma.scenario.deleteMany({ where: { moduleId: module.id } });
    await prisma.quizQuestion.deleteMany({ where: { moduleId: module.id } });
    await prisma.scenario.createMany({ data: item.scenarios.map((scenario, order) => ({ moduleId: module.id, title: scenario.title, context: scenario.context, prompt: scenario.prompt, choices: scenario.choices, explanation: scenario.explanation, order })) });
    await prisma.quizQuestion.createMany({ data: item.questions.map((question, order) => ({ moduleId: module.id, prompt: question.prompt, choices: question.choices, answer: question.answer, explanation: question.explanation, order })) });
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword && adminPassword.length >= 8) {
    const userId = randomUUID();
    const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
    const user = existing ?? await prisma.user.create({ data: { id: userId, name: "cyberguardNRC administrator", email: adminEmail, emailVerified: true, role: UserRole.ADMIN, participantCode: `ADMIN-${Date.now()}` } });
    await prisma.user.update({ where: { id: user.id }, data: { role: UserRole.ADMIN, emailVerified: true } });
    const password = await bcrypt.hash(adminPassword, 12);
    await prisma.account.upsert({ where: { providerId_accountId: { providerId: "credential", accountId: user.id } }, update: { password }, create: { id: randomUUID(), accountId: user.id, providerId: "credential", userId: user.id, password } });
    console.log(`Admin ready: ${adminEmail}`);
  }
  console.log(`Seeded ${fallbackModules.length} training modules.`);
}

main().catch((error) => { console.error(error); process.exit(1); }).finally(async () => prisma.$disconnect());
