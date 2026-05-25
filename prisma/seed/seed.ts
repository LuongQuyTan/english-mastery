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

// All seeded lesson files. New batches drop into this list (one entry per
// two-week file). Missing files are skipped with a warning so the seed never
// hard-fails on a fresh checkout while content is still being generated.
const LESSON_FILES = [
  "phase1-week1-2.json",
  "phase1-week3-4.json",
  "phase1-week5-6.json",
  "phase1-week7-8.json",
  "phase2-week9-10.json",
  "phase2-week11-12.json",
  "phase2-week13-14.json",
  "phase2-week15.json",
  "phase2-week15-16.json",
  "phase3-week17-18.json",
  "phase3-week19-20.json",
  "phase3-week21-22.json",
  "phase3-week23-24.json",
];

async function seedLessons() {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  let totalSeeded = 0;

  for (const fileName of LESSON_FILES) {
    const lessonsPath = join(__dirname, fileName);
    let lessons: LessonSeed[];
    try {
      const raw = await readFile(lessonsPath, "utf-8");
      lessons = JSON.parse(raw);
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") {
        console.log(`⚠ Skip ${fileName} — not generated yet`);
        continue;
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
    totalSeeded += lessons.length;
    console.log(`✓ ${fileName}: ${lessons.length} lessons`);
  }
  console.log(`✓ Total lessons seeded: ${totalSeeded}`);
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
