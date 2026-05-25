import Link from "next/link";

export default function LessonNotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold mb-3">Lesson not found</h1>
      <p className="text-muted mb-6">
        Lesson này chưa được seed vào database, hoặc ID không hợp lệ.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-white hover:bg-primary-hover transition-colors"
      >
        Về Dashboard
      </Link>
    </main>
  );
}
