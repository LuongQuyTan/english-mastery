import Link from "next/link";
import { ArrowLeft, Settings as SettingsIcon, User } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ExportButton } from "@/components/settings/ExportButton";
import { ResetButton } from "@/components/settings/ResetButton";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const user = await getCurrentUser();

  const [completedCount, sentenceCount, daysActive, totalMinutes] = await Promise.all([
    prisma.lessonProgress.count({
      where: { userId: user.id, completedAt: { not: null } },
    }),
    prisma.userSentence.count({ where: { userId: user.id } }),
    prisma.dailyActivity.count({ where: { userId: user.id } }),
    prisma.dailyActivity
      .aggregate({
        where: { userId: user.id },
        _sum: { totalMinutes: true },
      })
      .then((r) => r._sum.totalMinutes ?? 0),
  ]);

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
      <header className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
        <h1 className="mt-1 flex items-center gap-2 text-2xl sm:text-3xl font-semibold">
          <SettingsIcon className="h-6 w-6" />
          Settings
        </h1>
      </header>

      <div className="space-y-6">
        <Section
          title="Profile"
          description="Single-user app — chỉ một profile, không có authentication."
        >
          <div className="flex items-center gap-3 rounded-md border border-border bg-white p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-xs text-muted font-mono">{user.id}</p>
            </div>
          </div>
        </Section>

        <Section
          title="Stats"
          description="Tổng quan tiến độ trong 6 tháng học."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatBox label="Lessons xong" value={completedCount} />
            <StatBox label="Câu đã viết" value={sentenceCount} />
            <StatBox label="Ngày active" value={daysActive} />
            <StatBox label="Tổng phút" value={totalMinutes} />
          </div>
        </Section>

        <Section
          title="Export"
          description="Tải toàn bộ dữ liệu dưới dạng JSON để backup hoặc phân tích sau này."
        >
          <ExportButton />
        </Section>

        <Section
          title="Danger zone"
          description="Reset xóa toàn bộ progress, câu đã viết, streak, quiz results. Lessons (content) sẽ giữ nguyên."
          danger
        >
          <ResetButton />
        </Section>
      </div>
    </main>
  );
}

function Section({
  title,
  description,
  danger,
  children,
}: {
  title: string;
  description: string;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`rounded-lg border p-5 ${
        danger ? "border-danger/30 bg-danger-bg/30" : "border-border bg-white"
      }`}
    >
      <h2 className={`text-sm font-medium ${danger ? "text-danger" : ""}`}>
        {title}
      </h2>
      <p className="mt-1 mb-4 text-xs text-muted">{description}</p>
      {children}
    </section>
  );
}

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-border bg-white p-3 text-center">
      <p className="text-2xl font-semibold tabular-nums">{value}</p>
      <p className="mt-0.5 text-xs text-muted">{label}</p>
    </div>
  );
}
