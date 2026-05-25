import type { WeeklyQuiz } from "./types";

export const week10Quiz: WeeklyQuiz = {
  week: 10,
  title: "Tổng hợp Week 10 — May / Might / Could (Possibility & Soft Suggestions)",
  questions: [
    {
      id: "q1",
      scenario:
        "Báo cáo client về risk có thể impact release — câu nào diplomatic nhất?",
      options: [
        "The release will slip to Tuesday.",
        "The release might slip to Tuesday if the QA cycle takes longer than expected.",
        "The release is slipping to Tuesday.",
        "The release slips to Tuesday.",
      ],
      correctAnswer: 1,
      explanation:
        "'Might slip + if...' = diplomatic acknowledgment về risk, không commit cứng vào việc slip. 'Will slip' là khẳng định, dùng khi đã chắc chắn.",
    },
    {
      id: "q2",
      scenario:
        "Trong incident investigation, đề xuất hypothesis về root cause — câu nào tự nhiên?",
      options: [
        "This is definitely a caching issue.",
        "This could be a caching issue, or it could be a CDN config problem — let me check both before we decide on a rollback.",
        "This will be a caching issue.",
        "This is being a caching issue.",
      ],
      correctAnswer: 1,
      explanation:
        "'Could be ... or could be ...' = mở 2 hypothesis song song mà chưa khẳng định. Câu A quá chắc chắn khi chưa có evidence.",
    },
    {
      id: "q3",
      scenario:
        "Post-mortem hypothesis về incident — câu nào ĐÚNG cấu trúc?",
      options: [
        "The pod may run out of memory before crashing.",
        "The pod may has run out of memory.",
        "The pod may have run out of memory before crashing — the logs show a steady memory climb.",
        "The pod may to have run out of memory.",
      ],
      correctAnswer: 2,
      explanation:
        "Suy đoán về việc đã xảy ra trong quá khứ → 'may have + V3' (run out). Câu A là 'có khả năng sẽ' (present), không phù hợp post-mortem.",
    },
    {
      id: "q4",
      scenario:
        "Diplomatic giải thích cho client khi bạn không thấy email họ gửi — câu nào tốt nhất?",
      options: [
        "I didn't see your email.",
        "Your email may not be sent.",
        "I may have missed your latest message in the volume of escalations last week — could you forward it again?",
        "I will miss your email.",
      ],
      correctAnswer: 2,
      explanation:
        "'May have missed + V3' = diplomatic suy đoán quá khứ + nhận trách nhiệm nhẹ + đề nghị resend. Pattern professional chuẩn.",
    },
    {
      id: "q5",
      scenario:
        "Code review comment cho engineer khác — câu nào diplomatic nhất?",
      options: [
        "You should extract this into a helper.",
        "Extract this into a helper.",
        "You might want to extract this into a helper for reusability across the other 2 controllers we are building next sprint.",
        "Extract this helper now.",
      ],
      correctAnswer: 2,
      explanation:
        "'You might want to + V + lý do' = mềm + có context. 'You should' tone bossy hơn cho PR review.",
    },
    {
      id: "q6",
      scenario:
        "Đề xuất với client trong call về cách giảm risk launch:",
      options: [
        "You must do a phased rollout.",
        "We could consider phasing the rollout to reduce risk — happy to walk through the plan together this week.",
        "Do phased rollout.",
        "You will do phased rollout.",
      ],
      correctAnswer: 1,
      explanation:
        "'We could consider + V-ing' (inclusive, mềm) + 'happy to walk through' (offer collaborate) = diplomatic chuẩn cho client.",
    },
    {
      id: "q7",
      scenario:
        "Câu nào diễn đạt LỆNH CẤM (formal policy)?",
      options: [
        "We may not finish today.",
        "External contractors may not access the production database without prior written approval from the security team.",
        "It may not rain tomorrow.",
        "The deploy may not succeed.",
      ],
      correctAnswer: 1,
      explanation:
        "'May not access ... without approval' = formal prohibition (rule/policy). 3 câu khác là 'khả năng không xảy ra' (possibility).",
    },
    {
      id: "q8",
      scenario:
        "Trong RCA, câu nào RULE OUT 1 hypothesis MẠNH nhất?",
      options: [
        "The bug may not have been in our service.",
        "The bug might not have been in our service.",
        "The bug couldn't have been in our service — we didn't deploy that day, and our metrics were flat.",
        "The bug may not be in our service.",
      ],
      correctAnswer: 2,
      explanation:
        "'Couldn't have + V3' + evidence = rule out mạnh nhất. 'May not have' / 'might not have' nhẹ hơn (vẫn để mở khả năng).",
    },
    {
      id: "q9",
      scenario:
        "Propose 2 options cho client trong call — câu nào KHÔNG áp đặt?",
      options: [
        "You must pick option A.",
        "We could either ship behind a feature flag, or we might consider a pilot with one tenant first — which would your team prefer given the upcoming exec review?",
        "Pick option A.",
        "Option A is the only choice.",
      ],
      correctAnswer: 1,
      explanation:
        "'We could either ... or might consider ... — which would your team prefer?' = propose 2 options + invite input. Pattern diplomatic Phase 2 chuẩn.",
    },
    {
      id: "q10",
      scenario:
        "Escalation email diplomatic cho client exec — câu nào tốt nhất?",
      options: [
        "We will not deliver. Fix this now.",
        "Following up on the Friday incident: the latency spike may have been caused by the new caching layer, and we may not be able to commit to the original Monday rollout without additional risk. You might want to consider holding the rollout until our full post-mortem on Wednesday — could we set up a 20-minute call tomorrow to walk through the findings?",
        "Deliver is impossible.",
        "You should fix the review.",
      ],
      correctAnswer: 1,
      explanation:
        "Pattern escalation chuẩn: 'may have caused' (hypothesis quá khứ) + 'may not be able to' (diplomatic risk) + 'You might want to consider' (soft suggest) + 'Could we set up' (polite request).",
    },
  ],
};
