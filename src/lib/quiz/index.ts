import { week01Quiz } from "./quiz-week-01";
import { week02Quiz } from "./quiz-week-02";
import { week03Quiz } from "./quiz-week-03";
import { week04Quiz } from "./quiz-week-04";
import { week05Quiz } from "./quiz-week-05";
import { week06Quiz } from "./quiz-week-06";
import { week07Quiz } from "./quiz-week-07";
import { week08Quiz } from "./quiz-week-08";
import { week09Quiz } from "./quiz-week-09";
import { week10Quiz } from "./quiz-week-10";
import { week11Quiz } from "./quiz-week-11";
import { week12Quiz } from "./quiz-week-12";
import { week13Quiz } from "./quiz-week-13";
import { week14Quiz } from "./quiz-week-14";
import { week15Quiz } from "./quiz-week-15";
import type { WeeklyQuiz } from "./types";

const ALL_QUIZZES: WeeklyQuiz[] = [
  week01Quiz,
  week02Quiz,
  week03Quiz,
  week04Quiz,
  week05Quiz,
  week06Quiz,
  week07Quiz,
  week08Quiz,
  week09Quiz,
  week10Quiz,
  week11Quiz,
  week12Quiz,
  week13Quiz,
  week14Quiz,
  week15Quiz,
];

export function getQuizForWeek(week: number): WeeklyQuiz | null {
  return ALL_QUIZZES.find((q) => q.week === week) ?? null;
}

export function hasQuizForWeek(week: number): boolean {
  return ALL_QUIZZES.some((q) => q.week === week);
}

export type { WeeklyQuiz, QuizQuestion } from "./types";
