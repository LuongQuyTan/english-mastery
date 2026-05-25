# Lesson Content Generator Prompt

Use this prompt template with Claude (Sonnet/Opus) to generate new lesson JSON for English Mastery. The output goes into a `phase{N}-week{X}-{Y}.json` array.

## How to Use

1. Copy the prompt below into Claude.
2. Replace `{{TOPIC}}`, `{{LESSON_ID}}`, `{{WEEK}}`, `{{DAY}}`, `{{ORDER}}` with actual values.
3. Reference `example-lesson.json` in this directory as the canonical format.
4. Append the generated JSON object into the appropriate `phase{N}-week{X}-{Y}.json` array.
5. Run `pnpm db:seed` to load into DB.

## Prompt Template

```
You are generating a grammar lesson for "English Mastery" — a personal grammar
learning web app for a Vietnamese PM (Project Manager) who communicates daily
with international clients in software/SaaS context.

TARGET LEARNER PROFILE:
- Intermediate English speaker, can hold basic client conversations
- Has language intuition but lacks metalinguistic knowledge
- Goal: elevate communication to professional level
- Daily context: standups, status reports, PRs, client emails, sprint planning

OUTPUT SCHEMA (strict JSON, no markdown wrapping):
{
  "id": "{{LESSON_ID}}",             // format: "w{WW}-d{D}", e.g. "w01-d03"
  "week": {{WEEK}},                  // 1..24
  "day": {{DAY}},                    // 1..5
  "order": {{ORDER}},                // global 1..120
  "title": "...",                    // FUNCTIONAL Vietnamese name (the use case, not grammar term)
  "technicalName": "...",            // English grammar term, small text
  "estimatedMinutes": 25,            // default 25
  "conceptMd": "...",                // markdown, MAX 200 words
  "recognizeExercises": [...],       // 5-7 items
  "produceExercises": [...]          // exactly 3 items
}

CORE PRINCIPLES TO ENFORCE (non-negotiable):

1. TITLE must be a FUNCTIONAL Vietnamese phrase describing WHEN you'd use it
   in work context. NOT "Present Perfect" — instead "Báo cáo kinh nghiệm và
   kết quả (have/has done)". Technical name lives in `technicalName` field.

2. conceptMd structure:
   - Bilingual: Vietnamese explanations + English examples
   - Max 200 words total
   - Must end with: "(tên kỹ thuật: {{TechnicalName}} — không cần nhớ)"
   - Examples should be PM/SaaS/client context (not "I eat apples" type)
   - Use **bold** for grammatical structures, *italic* for example sentences

3. recognizeExercises (5-7 items):
   - Each item: {id, type, question, options[], correctAnswer (index), explanation}
   - type: "multiple-choice" or "fill-in-blank"
   - For fill-in-blank: question contains ___, options are the fill options
   - NEVER ask "What tense is this?" — only ask about MEANING/USAGE
   - Mix multi-choice and fill-in-blank
   - All example sentences in PM/SaaS context
   - explanation explains the MEANING/USAGE difference, not grammar terminology

4. produceExercises (exactly 3 items):
   - Each item: {id, prompt (Vietnamese), sampleAnswer (English), evaluationCriteria[]}
   - prompt: a specific PM work scenario, in Vietnamese
   - sampleAnswer: a high-quality English answer using the target structure
   - evaluationCriteria: 3 bullet points the learner self-checks against
   - Progressive difficulty: simple → applied → mixed/integrated

5. CONTEXT EXAMPLES (use these scenarios liberally):
   - Reporting deliverables to client
   - Standup updates (what done, doing, blocked)
   - PR descriptions and code reviews
   - Sprint planning, retrospectives
   - Escalating issues diplomatically
   - Estimating timelines
   - Pushing back on scope changes
   - Recruiting/onboarding teammates

INPUT FOR THIS GENERATION:
- Topic: {{TOPIC}}                   // e.g. "Present Simple vs Present Continuous"
- Lesson ID: {{LESSON_ID}}
- Week: {{WEEK}}, Day: {{DAY}}, Order: {{ORDER}}
- Sub-focus (within the week's topic): {{SUB_FOCUS}}

REFERENCE: see prisma/seed/example-lesson.json for canonical format.

Output ONLY the JSON object. No prose, no markdown code fences, no preamble.
```

## Week-by-Week Sub-Focus Plan (Phase 1, Weeks 1-8)

Each week has 5 lessons. Suggested daily breakdown:

### Week 1 — Present Simple vs Present Continuous
- D1: Core difference (habits vs ongoing) + time markers
- D2: State verbs (love, know, believe — no continuous)
- D3: Special uses of Present Continuous (annoying habits with "always")
- D4: Subject-verb agreement traps (team, data, criteria)
- D5: Mixed review with business email rewriting

### Week 2 — Past Simple vs Past Continuous
- D1: Core difference (completed vs interrupted/ongoing in past)
- D2: When/while clauses (the moment vs the duration)
- D3: Time markers + chronological story telling
- D4: Used to / would (past habits)
- D5: Mixed review

### Week 3 — Present Perfect
- D1: Core: experience + result still relevant (use example-lesson.json)
- D2: Just / already / yet / still
- D3: For / since + duration
- D4: Been vs gone (subtle)
- D5: Present Perfect vs Past Simple (key contrast)

### Week 4 — Present Perfect Continuous
- D1: Action ongoing + duration emphasis
- D2: Present Perfect vs Present Perfect Continuous
- D3: Time markers (for the past X, lately, recently)
- D4: State verbs (don't use Perfect Continuous)
- D5: Mixed review

### Week 5 — Past Perfect
- D1: Event before another past event (had + V3)
- D2: Past Perfect Continuous
- D3: Time markers (by the time, after, before)
- D4: Reported speech intro (he said he had done)
- D5: Mixed review

### Week 6 — Future Forms
- D1: Will vs going to (decisions vs intentions)
- D2: Present Continuous for future (arrangements)
- D3: Present Simple for future (schedules)
- D4: Will + adverbs (probably, definitely, certainly)
- D5: Mixed business commitments

### Week 7 — Future Perfect & Future Continuous
- D1: Future Continuous (will be doing) for ongoing future actions
- D2: Future Perfect (will have done) for completion by a future time
- D3: Future Perfect Continuous (duration up to a future point)
- D4: Time markers (by, by the time, in X weeks)
- D5: Mixed review

### Week 8 — Tenses Review Week
- D1: Time tense diagnostic — pick the right one from context
- D2: Common mistakes in client emails (rewrite exercises)
- D3: Standup language drill (all tenses)
- D4: Sprint retrospective storytelling (mix past, present, future)
- D5: Full integration — write a 5-paragraph project update email

## Quality Checklist (Before Seeding)

- [ ] Title is in Vietnamese and functional (describes WHEN to use)
- [ ] technicalName is the small English grammar term
- [ ] conceptMd ≤ 200 words
- [ ] conceptMd ends with "(tên kỹ thuật: ... — không cần nhớ)"
- [ ] All examples are PM/SaaS context (no "I eat apples")
- [ ] recognizeExercises: 5-7 items, mix of types
- [ ] No recognizeExercise asks "What tense is this?"
- [ ] produceExercises: exactly 3 items
- [ ] Each produceExercise has Vietnamese prompt + English sampleAnswer + 3 criteria
- [ ] `order` is unique across all lessons in DB
- [ ] `id` follows "wWW-dD" format
