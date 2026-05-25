import type { WeeklyQuiz } from "./types";

export const week11Quiz: WeeklyQuiz = {
  week: 11,
  title: "Tổng hợp Week 11 — Should / Ought to / Had better (Advice)",
  questions: [
    {
      id: "q1",
      scenario:
        "PR review comment cho teammate junior — câu nào diplomatic và actionable nhất?",
      options: [
        "You must add a unit test.",
        "Add a test.",
        "You should add a unit test for the edge case where the input is empty — that path isn't covered today and we hit it in production last month.",
        "Add unit test now.",
      ],
      correctAnswer: 2,
      explanation:
        "'You should + V + reasoning + history' = advice với context. 'You must' tone bossy; 'Add' (imperative) thiếu mentoring tone.",
    },
    {
      id: "q2",
      scenario:
        "Postmortem self-reflection (team-level, no blame) — câu nào tốt nhất?",
      options: [
        "Engineering didn't run the load test.",
        "We should have run a load test before scaling the new caching layer to all tenants — adding that step to the deploy checklist starting next sprint.",
        "You should have run the load test.",
        "Someone should run load test next time.",
      ],
      correctAnswer: 1,
      explanation:
        "'We should have + V3' = team-level reflection (no blame) + action item. Câu C đổ lỗi cá nhân; A,D thiếu reflection/action.",
    },
    {
      id: "q3",
      scenario:
        "Khuyến cáo mạnh và khẩn cấp cho on-call team trong incident — câu nào tự nhiên?",
      options: [
        "You should rollback.",
        "We had better roll back the deploy now — the error rate is still climbing and we are 8 minutes into the SLA window.",
        "You ought to rollback eventually.",
        "Maybe rollback.",
      ],
      correctAnswer: 1,
      explanation:
        "'Had better + V' = khuyến cáo mạnh + ngụ ý hậu quả xấu nếu không làm. Phù hợp tone urgency trong incident, mạnh hơn 'should'.",
    },
    {
      id: "q4",
      scenario:
        "Phân biệt: 'We should validate this' vs 'We should have validated this.' — sự khác biệt?",
      options: [
        "Nghĩa giống hệt nhau.",
        "Câu 1 = đề xuất hành động hiện tại / tương lai; Câu 2 = regret quá khứ (lẽ ra nên, đã không làm).",
        "Câu 1 = quá khứ; Câu 2 = hiện tại.",
        "Câu 2 sai grammar.",
      ],
      correctAnswer: 1,
      explanation:
        "'Should + V' = advice cho hiện tại/tương lai. 'Should have + V3' = regret hindsight về quá khứ. Quan trọng phân biệt trong postmortem vs planning.",
    },
    {
      id: "q5",
      scenario:
        "Postmortem document — câu nào SAI cấu trúc?",
      options: [
        "We should have invested more in QA automation last quarter.",
        "In hindsight, we should have caught the regression earlier.",
        "We should have to escalate this to leadership sooner.",
        "Ideally, the runbook should have included a rollback plan.",
      ],
      correctAnswer: 2,
      explanation:
        "'Should have' KHÔNG đi với 'to + V'. Đúng: 'We should have escalated this sooner' (V3 trực tiếp, không to + V).",
    },
    {
      id: "q6",
      scenario:
        "Phê bình hồi tố diplomatic về 1 quyết định trong release vừa rồi — câu nào tốt nhất?",
      options: [
        "You shouldn't have shipped on Friday.",
        "We shouldn't have shipped on a Friday afternoon before a holiday weekend — the on-call rotation was thin and we didn't have eyes on the rollout. Locking in a 'no Friday deploys' policy starting this sprint.",
        "Friday deploy was bad.",
        "Don't deploy Friday.",
      ],
      correctAnswer: 1,
      explanation:
        "'We shouldn't have + V3' (team-level, no blame) + reasoning + action item ('locking in policy') = pattern phê bình hồi tố chuẩn.",
    },
    {
      id: "q7",
      scenario:
        "Email cho client đề xuất 1 hành động phòng ngừa — câu nào tự nhiên?",
      options: [
        "You must run security review.",
        "Run security review.",
        "Given the scope of this change, you might want to consider running a security review before we go to production — happy to coordinate with your security team if helpful.",
        "Security review is required.",
      ],
      correctAnswer: 2,
      explanation:
        "'You might want to consider + V-ing' = soft advice + 'happy to coordinate' (offer help) = diplomatic cho client. Câu A,B,D tone command.",
    },
    {
      id: "q8",
      scenario:
        "Phân biệt sức mạnh tone: 'You should rollback' vs 'You had better rollback' — sự khác biệt?",
      options: [
        "Nghĩa giống nhau.",
        "'Should' = advice nhẹ; 'Had better' = mạnh hơn + ngụ ý hậu quả xấu nếu không làm.",
        "'Should' formal hơn 'had better'.",
        "'Had better' sai grammar.",
      ],
      correctAnswer: 1,
      explanation:
        "'Had better' carries warning weight — implies negative consequence nếu không làm. Dùng trong incident urgency; với client communication nên dùng 'should' / 'might want to'.",
    },
    {
      id: "q9",
      scenario:
        "Sprint retro action item — câu nào tốt nhất?",
      options: [
        "We should add E2E tests.",
        "Going forward, we should require at least one E2E test for any new endpoint before merge — adding it to the PR template this week.",
        "Add E2E tests.",
        "E2E tests must be added.",
      ],
      correctAnswer: 1,
      explanation:
        "'Going forward, we should + V + concrete commitment (PR template this week)' = action item actionable. Câu A vague; D quá hardline.",
    },
    {
      id: "q10",
      scenario:
        "Postmortem section 'What went wrong' với tone diplomatic nhất:",
      options: [
        "Engineering didn't communicate the deployment window.",
        "We shouldn't have skipped the pre-deploy comm to the on-call team. We should have posted a 30-minute heads-up in #ops as our runbook calls for — adding it back to the deploy script as a required step.",
        "Engineering messed up communication.",
        "On-call team didn't know about deploy. Their fault.",
      ],
      correctAnswer: 1,
      explanation:
        "'Shouldn't have + V3' + 'should have + V3' (team-level reflection) + action item = pattern postmortem chuẩn. Câu A,C,D đều đổ lỗi hoặc thiếu reflection.",
    },
  ],
};
