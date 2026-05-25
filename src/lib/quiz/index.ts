import { week01Quiz } from "./quiz-week-01";
import { week02Quiz } from "./quiz-week-02";
import type { WeeklyQuiz } from "./types";

const ALL_QUIZZES: WeeklyQuiz[] = [week01Quiz, week02Quiz];

export function getQuizForWeek(week: number): WeeklyQuiz | null {
  return ALL_QUIZZES.find((q) => q.week === week) ?? null;
}

export function hasQuizForWeek(week: number): boolean {
  return ALL_QUIZZES.some((q) => q.week === week);
}

export type { WeeklyQuiz, QuizQuestion } from "./types";
