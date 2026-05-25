import Link from "next/link";
import { Lock, CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { TOTAL_WEEKS, LESSONS_PER_WEEK } from "@/lib/constants";

export type ScheduleLesson = {
  id: string;
  order: number;
  week: number;
  day: number;
  title: string;
};

export type LessonStatus =
  | "done"
  | "in_progress"
  | "available"
  | "locked"
  | "unseeded";

type Props = {
  lessons: ScheduleLesson[]; // only those seeded in DB
  statusByOrder: Map<number, LessonStatus>; // for ALL orders 1..120
};

/**
 * 24 weeks (rows) x 5 days (cols) grid. Unseeded lessons render as muted
 * "Coming soon" placeholders.
 */
export function ScheduleGrid({ lessons, statusByOrder }: Props) {
  const byOrder = new Map(lessons.map((l) => [l.order, l]));

  const weeks = Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1);
  const days = Array.from({ length: LESSONS_PER_WEEK }, (_, i) => i + 1);

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-1 text-sm">
        <thead>
          <tr>
            <th className="px-2 py-1 text-xs font-medium text-muted text-left">
              Week
            </th>
            {days.map((d) => (
              <th
                key={d}
                className="px-2 py-1 text-xs font-medium text-muted text-left"
              >
                Day {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={w}>
              <th className="px-2 py-2 text-xs text-muted text-left font-mono align-top">
                W{w.toString().padStart(2, "0")}
              </th>
              {days.map((d) => {
                const order = (w - 1) * LESSONS_PER_WEEK + d;
                const lesson = byOrder.get(order);
                const status: LessonStatus = lesson
                  ? statusByOrder.get(order) ?? "locked"
                  : "unseeded";
                return (
                  <td key={d} className="align-top">
                    <Cell
                      order={order}
                      status={status}
                      lesson={lesson ?? null}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cell({
  order,
  status,
  lesson,
}: {
  order: number;
  status: LessonStatus;
  lesson: ScheduleLesson | null;
}) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;

  const inner = (
    <div
      className={`relative h-full min-h-[64px] rounded-md border ${meta.border} ${meta.bg} px-2.5 py-2 text-left transition-colors ${
        meta.clickable ? "hover:border-foreground/30 cursor-pointer" : ""
      }`}
    >
      <div className="flex items-center gap-1 mb-1">
        <Icon className={`h-3.5 w-3.5 ${meta.iconColor}`} />
        <span className="text-[10px] font-mono text-muted tabular-nums">
          #{order}
        </span>
      </div>
      <p
        className={`text-xs leading-snug line-clamp-2 ${meta.textColor}`}
        title={lesson?.title ?? `Lesson #${order} chưa seed`}
      >
        {lesson?.title ?? "Coming soon"}
      </p>
    </div>
  );

  if (meta.clickable && lesson) {
    return <Link href={`/lesson/${lesson.id}`}>{inner}</Link>;
  }
  return inner;
}

const STATUS_META: Record<
  LessonStatus,
  {
    border: string;
    bg: string;
    textColor: string;
    icon: typeof CheckCircle2;
    iconColor: string;
    clickable: boolean;
  }
> = {
  done: {
    border: "border-accent/40",
    bg: "bg-success-bg",
    textColor: "text-foreground",
    icon: CheckCircle2,
    iconColor: "text-accent",
    clickable: true,
  },
  in_progress: {
    border: "border-primary/40",
    bg: "bg-primary/5",
    textColor: "text-foreground",
    icon: PlayCircle,
    iconColor: "text-primary",
    clickable: true,
  },
  available: {
    border: "border-border",
    bg: "bg-white",
    textColor: "text-foreground",
    icon: Circle,
    iconColor: "text-muted",
    clickable: true,
  },
  locked: {
    border: "border-border",
    bg: "bg-muted-bg/40",
    textColor: "text-muted",
    icon: Lock,
    iconColor: "text-muted",
    clickable: false,
  },
  unseeded: {
    border: "border-dashed border-border",
    bg: "bg-transparent",
    textColor: "text-muted/60",
    icon: Circle,
    iconColor: "text-muted/40",
    clickable: false,
  },
};
