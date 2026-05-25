export type QuizQuestion = {
  id: string;
  scenario: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type WeeklyQuiz = {
  week: number;
  title: string;
  questions: QuizQuestion[];
};
