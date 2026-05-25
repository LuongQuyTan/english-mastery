import { PrismaClient } from "@prisma/client";
import { readFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const prisma = new PrismaClient();

const DEFAULT_USER_ID = "user-luong";
const DEFAULT_USER_NAME = "Lương";

type LessonSeed = {
  id: string;
  week: number;
  day: number;
  order: number;
  title: string;
  technicalName: string;
  conceptMd: string;
  estimatedMinutes: number;
  recognizeExercises: unknown[];
  produceExercises: unknown[];
};

async function seedUser() {
  const user = await prisma.user.upsert({
    where: { id: DEFAULT_USER_ID },
    update: { name: DEFAULT_USER_NAME },
    create: { id: DEFAULT_USER_ID, name: DEFAULT_USER_NAME },
  });
  console.log(`✓ User: ${user.name} (${user.id})`);
}

async function seedLessons() {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const lessonsPath = join(__dirname, "phase1-week1-2.json");

  let lessons: LessonSeed[];
  try {
    const raw = await readFile(lessonsPath, "utf-8");
    lessons = JSON.parse(raw);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      console.log("⚠ No phase1-week1-2.json yet — skipping lesson seed");
      return;
    }
    throw err;
  }

  for (const lesson of lessons) {
    await prisma.lesson.upsert({
      where: { id: lesson.id },
      update: {
        week: lesson.week,
        day: lesson.day,
        order: lesson.order,
        title: lesson.title,
        technicalName: lesson.technicalName,
        conceptMd: lesson.conceptMd,
        estimatedMinutes: lesson.estimatedMinutes,
        recognizeExercises: lesson.recognizeExercises as never,
        produceExercises: lesson.produceExercises as never,
      },
      create: {
        id: lesson.id,
        week: lesson.week,
        day: lesson.day,
        order: lesson.order,
        title: lesson.title,
        technicalName: lesson.technicalName,
        conceptMd: lesson.conceptMd,
        estimatedMinutes: lesson.estimatedMinutes,
        recognizeExercises: lesson.recognizeExercises as never,
        produceExercises: lesson.produceExercises as never,
      },
    });
  }
  console.log(`✓ Lessons seeded: ${lessons.length}`);
}

async function main() {
  console.log("Seeding English Mastery database...");
  await seedUser();
  await seedLessons();
  console.log("Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
