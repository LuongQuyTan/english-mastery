import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Props = {
  lesson:
    | {
        id: string;
        week: number;
        day: number;
        title: string;
        technicalName: string;
        estimatedMinutes: number;
        hasProgress: boolean; // true if user already opened this lesson
      }
    | null;
};

export function TodayLessonCard({ lesson }: Props) {
  if (!lesson) {
    return (
      <div className="rounded-lg border border-accent/30 bg-success-bg p-6">
        <div className="flex items-center gap-2 text-accent mb-2">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-medium">Tất cả lessons đã hoàn thành.</span>
        </div>
        <p className="text-sm text-foreground/70">
          Phase 1 (Week 1-8) sẽ có thêm content. Đợi đợt seed tiếp theo.
        </p>
      </div>
    );
  }

  return (
    <Link
      href={`/lesson/${lesson.id}`}
      className="block rounded-lg border-2 border-primary bg-primary/5 p-6 hover:bg-primary/10 transition-colors group"
    >
      <p className="text-xs text-primary font-medium uppercase tracking-wide mb-1">
        Lesson hôm nay
      </p>
      <h2 className="text-xl font-semibold leading-snug mb-1">{lesson.title}</h2>
      <p className="text-xs text-muted mb-4">
        W{lesson.week} · D{lesson.day} · ~{lesson.estimatedMinutes} phút
        {lesson.hasProgress && (
          <span className="ml-2 text-primary">• đang dở</span>
        )}
      </p>
      <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
        {lesson.hasProgress ? "Tiếp tục" : "Bắt đầu"}
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
