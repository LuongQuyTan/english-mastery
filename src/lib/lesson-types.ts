/**
 * TypeScript shapes for the JSON-typed Prisma fields on Lesson model.
 * Mirrors the schema we generate in prisma/seed/phase1-week1-2.json.
 */

export type RecognizeExerciseType = "multiple-choice" | "fill-in-blank";

export type RecognizeExercise = {
  id: string;
  type: RecognizeExerciseType;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type ProduceExercise = {
  id: string;
  prompt: string;
  sampleAnswer: string;
  evaluationCriteria: string[];
};

export type SelfAssessment = "pass" | "improve";

/** Helper: narrow the Prisma JsonValue arrays into typed arrays. */
export function asRecognizeExercises(value: unknown): RecognizeExercise[] {
  if (!Array.isArray(value)) return [];
  return value as RecognizeExercise[];
}

export function asProduceExercises(value: unknown): ProduceExercise[] {
  if (!Array.isArray(value)) return [];
  return value as ProduceExercise[];
}
