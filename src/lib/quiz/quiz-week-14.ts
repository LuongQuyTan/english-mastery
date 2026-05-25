import type { WeeklyQuiz } from "./types";

export const week14Quiz: WeeklyQuiz = {
  week: 14,
  title: "Tổng hợp Week 14 — Modal + Perfect (Postmortem Reasoning)",
  questions: [
    {
      id: "q1",
      scenario:
        "Postmortem self-reflection (regret + team-level) — câu nào tốt nhất?",
      options: [
        "We didn't run the load test.",
        "In hindsight, we should have run a full load test before scaling the new caching layer to all tenants — adding it as a required step in the deploy checklist starting this sprint.",
        "You should have run the load test.",
        "We should run a load test.",
      ],
      correctAnswer: 1,
      explanation:
        "'Should have + V3' = regret quá khứ (lẽ ra nên, đã không). 'In hindsight' frame mở reflection. Team-level ('we') không đổ lỗi cá nhân. Câu D dùng 'should' (present) — không phù hợp postmortem.",
    },
    {
      id: "q2",
      scenario:
        "Incident review — suy luận RẤT chắc chắn về root cause dựa trên bằng chứng (timing + log match):",
      options: [
        "The cron caused it.",
        "The cron job must have triggered the 500 spike — the timestamp on the failing requests matches the cron execution down to the second.",
        "The cron may have caused it.",
        "The cron could have caused it.",
      ],
      correctAnswer: 1,
      explanation:
        "'Must have + V3' = past deduction với high confidence + evidence. Phù hợp khi có strong evidence. 'May have / could have' tone weaker — dùng khi chưa chắc.",
    },
    {
      id: "q3",
      scenario:
        "Diễn đạt cơ hội đã bỏ lỡ trong quá khứ (đã có thể làm, đã không) — câu nào tự nhiên?",
      options: [
        "We could prevent the outage.",
        "We could have prevented the outage if we had upgraded the connection pool config when it was flagged in the audit last quarter.",
        "We can prevent the outage.",
        "We should prevent the outage.",
      ],
      correctAnswer: 1,
      explanation:
        "'Could have + V3' = capability/opportunity quá khứ chưa được realize. + 'if we had + V3' = conditional 3rd cho hypothetical past. Pattern hindsight chuẩn.",
    },
    {
      id: "q4",
      scenario:
        "Phân biệt: 'should have done' vs 'must have done' vs 'could have done' — câu nào ĐÚNG về sự khác biệt?",
      options: [
        "Tất cả nghĩa giống nhau.",
        "Should have = regret/lẽ ra nên; Must have = deduction chắc chắn về quá khứ; Could have = opportunity quá khứ chưa realize (hoặc khả năng đã xảy ra).",
        "Should have = certainty; Must have = regret; Could have = obligation.",
        "Tất cả là tương lai.",
      ],
      correctAnswer: 1,
      explanation:
        "3 modal+perfect khác nhau về sắc thái: should have = regret, must have = deduction (chắc), could have = opportunity hoặc possibility. Phân biệt đúng trong postmortem rất quan trọng.",
    },
    {
      id: "q5",
      scenario:
        "Conditional 3 cho tình huống hypothetical quá khứ — câu nào tự nhiên?",
      options: [
        "If we knew about the dependency, we would avoid it.",
        "If we had known about the deprecated API last sprint, we would have prioritized the migration earlier and avoided the production breakage on Tuesday.",
        "If we have known, we would avoid.",
        "If we knew, we would have avoid.",
      ],
      correctAnswer: 1,
      explanation:
        "Conditional 3: 'If + past perfect (had known), would have + V3 (have prioritized, avoided)'. Pattern hypothetical past reasoning — phổ biến trong postmortem 'what if'.",
    },
    {
      id: "q6",
      scenario:
        "RULE OUT 1 hypothesis MẠNH nhất trong RCA — câu nào tốt nhất?",
      options: [
        "The bug may not have been in our service.",
        "The bug might not have been in our service.",
        "The bug couldn't have been in our service — we didn't deploy anything that day, the metrics for our pods were flat, and the error stack traces point to the upstream auth provider.",
        "The bug was not in our service.",
      ],
      correctAnswer: 2,
      explanation:
        "'Couldn't have + V3' + multiple evidence points = rule out mạnh nhất. 'May not have' / 'might not have' nhẹ hơn (vẫn để mở khả năng).",
    },
    {
      id: "q7",
      scenario:
        "Câu nào SAI cấu trúc trong postmortem doc?",
      options: [
        "We should have invested more in QA automation.",
        "The cache must have expired before the request came in.",
        "We could have prevented this with a smoke test.",
        "We should have to escalate this sooner.",
      ],
      correctAnswer: 3,
      explanation:
        "'Should have' KHÔNG đi với 'to + V'. Đúng: 'We should have escalated this sooner' (V3 trực tiếp). 3 câu kia đều đúng cấu trúc modal + have + V3.",
    },
    {
      id: "q8",
      scenario:
        "Postmortem hypothesis chưa chắc (đề xuất 1 trong nhiều khả năng):",
      options: [
        "The latency must have been the new query.",
        "The latency was the new query.",
        "The latency may have been caused by the new query plan, or it could have been triggered by the increased traffic from the marketing campaign that launched the same morning — we are running a controlled test today to isolate.",
        "The latency could caused the new query.",
      ],
      correctAnswer: 2,
      explanation:
        "'May have / could have + V3' (2 hypothesis song song) + 'controlled test to isolate' = investigative tone phù hợp khi chưa root-caused. Câu A,B over-claim certainty.",
    },
    {
      id: "q9",
      scenario:
        "Acknowledge effort của teammate trong retro (deduction từ outcome):",
      options: [
        "Linh worked late.",
        "That refactor took 3 weeks of solo work — Linh must have put in a lot of late nights to get the test coverage to 95%.",
        "Linh must put late nights.",
        "Linh maybe worked late.",
      ],
      correctAnswer: 1,
      explanation:
        "'Must have + V3' (deduction về effort dựa trên outcome) = acknowledge work cụ thể. Câu B vừa accurate vừa professional appreciation.",
    },
    {
      id: "q10",
      scenario:
        "Đoạn postmortem đầy đủ kết hợp must have / should have / could have / would have — câu nào tốt nhất?",
      options: [
        "Cron broke things. Should test more. Could prevent. Would help.",
        "Based on the timing, the cron job must have triggered the outage, and we should have caught the regression in pre-deploy testing. We could have prevented the customer impact with a feature flag rollout, and if we had run the canary phase as our runbook specifies, we would have caught the spike before it affected the broader fleet. Action items: making canary mandatory and adding cron timing to the deploy advisory.",
        "Issue happened. We will fix.",
        "Cron caused. Sorry.",
      ],
      correctAnswer: 1,
      explanation:
        "Postmortem chuẩn: 'must have triggered' (deduction) + 'should have caught' (regret) + 'could have prevented' (missed opportunity) + 'if had + would have caught' (conditional 3) + action items. Pattern senior postmortem.",
    },
  ],
};
