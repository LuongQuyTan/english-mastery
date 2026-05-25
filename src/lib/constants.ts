// Single-user app — fixed user identity
export const DEFAULT_USER_ID = "user-luong";
export const DEFAULT_USER_NAME = "Lương";

// Time-limit thresholds (Principle 3: marathon, not sprint)
export const SOFT_LIMIT_MINUTES = 30;
export const HARD_LIMIT_MINUTES = 45;

// Lesson defaults
export const DEFAULT_LESSON_MINUTES = 25;
export const TOTAL_LESSONS = 120;
export const TOTAL_WEEKS = 24;
export const LESSONS_PER_WEEK = 5;

// 3 Core Principles (for rotating Dashboard quote)
export const PRINCIPLES = [
  "Học để viết được câu của chính mình trong context công việc — không học lý thuyết suông.",
  "Học để 'cảm' khi nào dùng cái nào — không học để nhớ tên rule.",
  "30 phút/ngày, đều đặn — marathon, không sprint.",
] as const;
