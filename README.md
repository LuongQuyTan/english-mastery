# English Mastery

Personal grammar learning web app — 6-month roadmap, designed for a PM communicating with international clients. Single user, single device, self-hosted.

> Built around 3 principles (see [PRD section 2](./PRD-english-learning-web.md)):
> 1. **Learn by writing your own sentences in work context** — not theory dumps.
> 2. **Learn to "feel" when to use what** — not memorize rule names.
> 3. **Marathon, not sprint** — 30 min/day, every day.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components, Server Actions) + TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL 16 (Docker) + Prisma ORM 6.x
- **UI primitives:** shadcn/ui (added incrementally) + lucide-react icons
- **Package manager:** pnpm

## Prerequisites

- **Node.js** ≥ 18.17 (recommended: v20+)
- **pnpm** ≥ 9
- **Docker Desktop** (must be running before `pnpm db:up`)
- **psql** (optional, useful for debugging)

## Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Copy env file
cp .env.example .env

# 3. Start Postgres (port 5436)
pnpm db:up

# 4. Run migrations + seed default user "Lương" + seed lessons
pnpm db:migrate
pnpm db:seed

# 5. Start dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Useful Scripts

| Script | Purpose |
|--------|---------|
| `pnpm dev` | Dev server (Next.js) |
| `pnpm build` | Production build |
| `pnpm typecheck` | TypeScript check, no emit |
| `pnpm db:up` / `db:down` | Start / stop Postgres container |
| `pnpm db:migrate` | Apply Prisma migrations (dev) |
| `pnpm db:seed` | Seed user + lessons from `prisma/seed/phase1-week1-2.json` |
| `pnpm db:reset` | Drop + re-create DB + re-seed (⚠ destructive) |
| `pnpm db:studio` | Open Prisma Studio (DB GUI) |

## Folder Structure

```
english-mastery/
├── src/
│   ├── app/                     # Next.js App Router routes
│   ├── components/              # UI components (lesson/, dashboard/, shared/)
│   └── lib/
│       ├── prisma.ts            # Prisma client singleton
│       └── constants.ts         # User ID, time limits, principles
├── prisma/
│   ├── schema.prisma            # 6 models (User, Lesson, LessonProgress, ...)
│   ├── migrations/
│   └── seed/
│       ├── seed.ts              # Seed script (user + lessons)
│       ├── phase1-week1-2.json  # 10 lessons content (generated)
│       ├── example-lesson.json  # 1 sample lesson for reference
│       └── content-generator-prompt.md  # AI prompt template for new lessons
├── docker-compose.yml           # Postgres 16 on port 5436
└── PRD-english-learning-web.md  # Source of truth for product design
```

## Generating More Lesson Content

Lessons are seeded from JSON, not hardcoded. To add more (e.g. Week 3-8):

1. Read `prisma/seed/content-generator-prompt.md`
2. Use Claude with the prompt template to generate new lesson JSON
3. Append to a new file like `prisma/seed/phase1-week3-4.json`
4. Update `prisma/seed/seed.ts` to load the new file
5. Run `pnpm db:seed`

## Project Status

**MVP scope:** Phase 1 only (40 lessons, weeks 1–8 — Tenses).
- Day 1: ✅ Foundation (Next.js + Docker + Prisma)
- Day 2: 🚧 Content generation (10 lessons, weeks 1–2)
- Day 3–6: Features F1–F7
- Day 7: Polish + verify

Phases 2 & 3 (modals, conditionals, business application) deferred until MVP usage validated.

## License

Personal project. Not for distribution.
