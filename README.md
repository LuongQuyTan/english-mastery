# English Mastery

Personal grammar learning web app — 6-month roadmap, designed for a PM communicating with international clients in software/SaaS context. Single user, single device, self-hosted.

> Built around 3 principles (see [PRD section 2](./PRD-english-learning-web.md)):
>
> 1. **Learn by writing your own sentences in work context** — not theory dumps.
> 2. **Learn to "feel" when to use what** — not memorize rule names.
> 3. **Marathon, not sprint** — 30 min/day, every day.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components, Server Actions) + TypeScript strict
- **Styling:** Tailwind CSS v4 (design tokens via `@theme`)
- **Database:** PostgreSQL 16 (Docker) + Prisma ORM 6.x
- **Markdown:** react-markdown + remark-gfm
- **Icons:** lucide-react
- **Package manager:** pnpm

## Prerequisites

- **Node.js** ≥ 18.17 (recommended: v20+)
- **pnpm** ≥ 9
- **Docker Desktop** (must be running before `pnpm db:up`)
- **psql** (optional — useful for debugging)

## Setup

```bash
pnpm install
cp .env.example .env
pnpm db:up            # Start Postgres on port 5436
pnpm db:migrate       # Apply schema
pnpm db:seed          # Seed user "Lương" + 10 lessons + Week 1-2 quizzes
pnpm dev              # → http://localhost:3000
```

## Useful Scripts

| Script | Purpose |
|--------|---------|
| `pnpm dev` | Dev server |
| `pnpm build` | Production build |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm db:up` / `db:down` | Start / stop Postgres container |
| `pnpm db:migrate` | Apply Prisma migrations (dev) |
| `pnpm db:seed` | Seed user + lessons from `prisma/seed/phase1-week1-2.json` |
| `pnpm db:reset` | Drop + re-create DB + re-seed (⚠ destructive) |
| `pnpm db:studio` | Prisma Studio (DB GUI) |

## Features (MVP — all 7 shipped)

| # | Feature | Route |
|---|---------|-------|
| F1 | Dashboard (streak, today's lesson, progress, principle quote) | `/` |
| F2 | Daily Lesson View (Concept → Recognize → Produce) with timer | `/lesson/[id]` |
| F3 | Time-limit reminders (30min banner + 45min modal) | inside lesson |
| F4 | Schedule (24-week roadmap grid with lock-by-order) | `/schedule` |
| F5 | My Sentences (search + filter by lesson/status) | `/sentences` |
| F6 | Weekly Quiz (10 situational questions, result + sentence mirror) | `/review/[week]` |
| F7 | Settings (profile, stats, export JSON, reset progress) | `/settings` |

## Folder Structure

```
english-mastery/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # F1 Dashboard
│   │   ├── lesson/[id]/              # F2 Daily Lesson + Server Actions
│   │   ├── schedule/                 # F4 Schedule
│   │   ├── sentences/                # F5 My Sentences
│   │   ├── settings/                 # F7 Settings + reset action
│   │   ├── review/[week]/            # F6 Weekly Quiz
│   │   └── api/export/               # JSON data export route
│   ├── components/
│   │   ├── lesson/                   # Lesson view (Shell, Timer, Reminder, 3 sections, Complete)
│   │   ├── dashboard/                # Streak, Today, Progress, PrincipleQuote
│   │   ├── schedule/ScheduleGrid.tsx
│   │   ├── sentences/                # Filter + Card
│   │   ├── settings/                 # Export + Reset
│   │   └── review/                   # Quiz UI + Result
│   └── lib/
│       ├── prisma.ts                 # Prisma singleton
│       ├── auth.ts                   # getCurrentUser() helper
│       ├── constants.ts              # IDs, time limits, principles
│       ├── lesson-types.ts           # JSON shape types
│       ├── use-lesson-timer.ts       # Timer hook (single source of truth)
│       ├── streak.ts                 # Pure streak + principle-rotation calc
│       └── quiz/                     # Hardcoded quiz content per week
├── prisma/
│   ├── schema.prisma                 # 6 models
│   ├── migrations/
│   └── seed/
│       ├── seed.ts                   # Seed script
│       ├── phase1-week1-2.json       # 10 lessons (Week 1-2)
│       ├── example-lesson.json       # Canonical reference format
│       └── content-generator-prompt.md  # AI prompt template for new weeks
├── docker-compose.yml
└── PRD-english-learning-web.md       # Source of truth for product design
```

## Generating More Lesson Content

Lessons are seeded from JSON, not hardcoded. To add Weeks 3-8:

1. Open `prisma/seed/content-generator-prompt.md` (contains full prompt template + sub-focus plan for Weeks 1-8)
2. Use Claude with the prompt + reference `prisma/seed/example-lesson.json`
3. Save output as `prisma/seed/phase1-week3-4.json` (one file per pair of weeks)
4. Add the new file's import to `prisma/seed/seed.ts`
5. Run `pnpm db:seed`

Quiz content for new weeks goes in `src/lib/quiz/quiz-week-XX.ts` and gets registered in `src/lib/quiz/index.ts`.

## Status

**MVP shipped** — all 7 features functional.

- ✅ Day 1: Foundation (Next.js + Docker + Prisma + 6 models)
- ✅ Day 2: Content — 10 lessons seeded (Week 1-2)
- ✅ Day 3: F2 Daily Lesson View
- ✅ Day 4: F1 Dashboard + F4 Schedule
- ✅ Day 5: F5 Sentences + F7 Settings
- ✅ Day 6: F6 Weekly Quiz + F3 Time-limit reminders
- ✅ Day 7: Production build verified, E2E flow verified, README finalized

**Content coverage:**

- ✅ **Phase 1 — Tenses (Week 1-8, 40 lessons + 8 quizzes):** Present Simple/Continuous, Past Simple/Continuous, Present Perfect, Present Perfect Continuous, Past Perfect, Future Forms, Future Perfect, Tenses Review
- ✅ **Phase 2 part — Modals (Week 9-15, 35 lessons + 7 quizzes):** Can/Could, May/Might, Should/Ought, Must/Have to, Would, Modal+Perfect, Hedging language
- ⏳ **Week 16-24 (Modals Review + Phase 3 Conditionals/Advanced):** deferred — user validating UX over 15-week run first
- **Total in DB: 75 lessons + 15 quizzes** (covers ~3.5 months of daily learning)

## Architectural Notes

- **All read pages are Server Components.** Interactivity (timer, exercises, quiz, modals) lives in Client Components.
- **Server Actions** for all mutations (no REST API endpoints, except `/api/export` for file download).
- **Single user (`user-luong`)** — no auth. `getCurrentUser()` upserts on read so first run is forgiving.
- **Lock-by-order:** lesson N+1 unlocks only when N has `completedAt`. Verified end-to-end.
- **Timer** is owned by one custom hook (`useLessonTimer`); display and reminder are pure consumers — no dual-ticker drift.
- **Streak** counted by days, not minutes (matches Principle 3 — marathon, not sprint).

## License

Personal project. Not for distribution.
