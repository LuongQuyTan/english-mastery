import type { WeeklyQuiz } from "./types";

export const week09Quiz: WeeklyQuiz = {
  week: 9,
  title: "Tổng hợp Week 9 — Can / Could / Be able to",
  questions: [
    {
      id: "q1",
      scenario:
        "Trong proposal cho client mới: 'Our team ___ deliver in 2-week sprints with bi-weekly demos starting from week 3.'",
      options: [
        "can to deliver",
        "can deliver",
        "cans deliver",
        "could deliver",
      ],
      correctAnswer: 1,
      explanation:
        "Mô tả năng lực hiện tại của team → 'can + V nguyên mẫu'. Modal verb không có 'to', không chia theo subject.",
    },
    {
      id: "q2",
      scenario:
        "Email cho client PM xin clarification — câu nào diplomatic và tự nhiên nhất?",
      options: [
        "Send me the acceptance criteria today.",
        "Can you send the acceptance criteria?",
        "Could you please share the updated acceptance criteria when you have a moment? Having them by Wednesday would help us scope the remaining work accurately.",
        "I demand the acceptance criteria.",
      ],
      correctAnswer: 2,
      explanation:
        "'Could you please + softener (when you have a moment) + business reason' = pattern diplomatic chuẩn cho client communication.",
    },
    {
      id: "q3",
      scenario:
        "Báo cáo client về incident xử lý xong: 'During the outage, our team ___ restore read traffic within 12 minutes by failing over to the standby database.'",
      options: [
        "could",
        "were able to",
        "can",
        "will be able to",
      ],
      correctAnswer: 1,
      explanation:
        "Thành công cụ thể trong quá khứ (1 lần, có timeline cụ thể) → 'were able to'. 'Could' chỉ dùng cho khả năng chung, không phải sự kiện đơn lẻ thành công.",
    },
    {
      id: "q4",
      scenario:
        "Email gửi CTO của client (formal) — xin phép propose lại timeline:",
      options: [
        "Can I move the timeline?",
        "May I propose revisiting the Q4 timeline together this week given the new compliance requirements that landed Friday?",
        "I will move the timeline.",
        "Move the timeline.",
      ],
      correctAnswer: 1,
      explanation:
        "VP/CTO của client = formal context → 'May I propose...?' phù hợp nhất. Kèm lý do để câu professional và xét đến phía client.",
    },
    {
      id: "q5",
      scenario:
        "Estimation cho client: cam kết năng lực sau khi triển khai infra mới — câu nào tự nhiên?",
      options: [
        "We will can support 5x more traffic.",
        "We can to support 5x more traffic.",
        "With the new infra live next month, we will be able to support 5x more traffic without scaling out.",
        "We could support 5x more traffic.",
      ],
      correctAnswer: 2,
      explanation:
        "Tương lai → 'will be able to + V'. Cấu trúc đúng: subject + will be able to + V nguyên mẫu. Câu A sai (will + can không kết hợp được).",
    },
    {
      id: "q6",
      scenario:
        "Slack DM cho teammate thân (casual) — xin join architecture review:",
      options: [
        "May I respectfully request to join the architecture review?",
        "Can I join the architecture review at 3 PM? I want to understand the new design before we kick off next sprint.",
        "Would it be possible for me to join the architecture review?",
        "Join the review.",
      ],
      correctAnswer: 1,
      explanation:
        "Slack với teammate thân — 'Can I' phù hợp tone casual. Câu A/C quá formal cho context internal Slack.",
    },
    {
      id: "q7",
      scenario:
        "Sprint review báo cáo accomplishment cụ thể despite obstacle — câu nào tự nhiên nhất?",
      options: [
        "This sprint, we could close 18 tickets.",
        "This sprint, we were able to close 18 tickets despite losing 2 days to the staging outage.",
        "This sprint, we can close 18 tickets.",
        "This sprint, we will be able to close 18 tickets.",
      ],
      correctAnswer: 1,
      explanation:
        "Thành tựu cụ thể trong sprint vừa rồi (đặc biệt là 'despite' obstacle) → 'were able to'. 'Could' không dùng cho thành tựu cụ thể.",
    },
    {
      id: "q8",
      scenario:
        "So sánh năng lực cũ vs mới sau khi migrate CI platform — câu nào tự nhiên?",
      options: [
        "Before the migration, we can only run tests sequentially. Now we could run them in parallel.",
        "Before the migration, we could only run integration tests sequentially, but now we can run all 12 test suites in parallel.",
        "Before the migration, we will run tests sequentially. Now we are able run them in parallel.",
        "Before the migration, we were able run tests. Now we cans run in parallel.",
      ],
      correctAnswer: 1,
      explanation:
        "Quá khứ (before migration) → could. Hiện tại (now) → can. Pattern so sánh năng lực 'could ... but now can ...' rất tự nhiên.",
    },
    {
      id: "q9",
      scenario:
        "Push-back diplomatic với client về deadline Friday — câu nào tốt nhất?",
      options: [
        "We can't deliver by Friday.",
        "Friday is impossible.",
        "We weren't able to meet the original Friday date because of the dependency on your security review, but could we agree on Wednesday next week as the new target?",
        "We won't deliver by Friday.",
      ],
      correctAnswer: 2,
      explanation:
        "'Weren't able to' (báo cáo trung thực) + lý do (dependency on your review) + 'could we agree' (đề xuất alternative) = pattern push-back diplomatic chuẩn.",
    },
    {
      id: "q10",
      scenario:
        "Trong email cho client: kết hợp request và offer giúp đỡ — câu nào diplomatic nhất?",
      options: [
        "Send credentials. I will write the runbook.",
        "Could you please confirm the production credentials are ready by Thursday so we can stay on track for the Monday cutover? In the meantime, could I help by drafting the runbook for your security team to review in parallel?",
        "Send me credentials Thursday. Can I write runbook?",
        "I need credentials Thursday. Maybe I do runbook.",
      ],
      correctAnswer: 1,
      explanation:
        "'Could you please + business reason' (request) + 'could I help by + V-ing' (offer) = pattern partnership chuẩn. Vừa nhờ vừa offer, không chỉ demand.",
    },
  ],
};
