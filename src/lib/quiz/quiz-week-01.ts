import type { WeeklyQuiz } from "./types";

export const week01Quiz: WeeklyQuiz = {
  week: 1,
  title: "Tổng hợp Week 1 — Present Simple vs Present Continuous",
  questions: [
    {
      id: "q1",
      scenario:
        "Client email: 'Can you tell me about your team's release process?' — Câu trả lời nào tự nhiên và đúng grammar nhất?",
      options: [
        "Our team is releasing features every 2 weeks.",
        "Our team releases features every 2 weeks.",
        "Our team release features every 2 weeks.",
        "Our team are releasing features every 2 weeks.",
      ],
      correctAnswer: 1,
      explanation:
        "'Every 2 weeks' = quy trình lặp lại → Present Simple. 'Team' (US English) = singular → 'releases'.",
    },
    {
      id: "q2",
      scenario:
        "Báo cáo task tuần này cho client: team đang busy với migration. Câu nào phù hợp nhất?",
      options: [
        "We migrate the auth service.",
        "We are migrating the auth service this week.",
        "We are needing to migrate the auth service.",
        "We migrating the auth service.",
      ],
      correctAnswer: 1,
      explanation:
        "'This week' = giai đoạn hiện tại đang diễn ra → Present Continuous. Câu C dùng 'need' (state verb) sai dạng.",
    },
    {
      id: "q3",
      scenario:
        "Client hỏi 'Do you understand my requirements?' — câu trả lời nào tự nhiên?",
      options: [
        "Yes, I am understanding them.",
        "Yes, I understand them.",
        "Yes, I am understand them.",
        "Yes, I understanding them.",
      ],
      correctAnswer: 1,
      explanation:
        "'Understand' là state verb → luôn dùng Present Simple, không bao giờ '-ing'.",
    },
    {
      id: "q4",
      scenario:
        "Diplomatic feedback: client hay thay đổi scope mid-sprint. Câu nào lịch sự nhất để raise vấn đề này?",
      options: [
        "The scope is always changing close to deadline.",
        "You always change scope at the deadline.",
        "The scope changes always close to deadline.",
        "You scope changing close to deadline.",
      ],
      correctAnswer: 0,
      explanation:
        "Câu A: passive subject (the scope) + 'be always + V-ing' → vừa diplomatic vừa diễn đạt frustration nhẹ. Câu B đổ lỗi trực tiếp 'you'. Câu C sai word order.",
    },
    {
      id: "q5",
      scenario:
        "Email cho client (US English) về team đang làm gì hôm nay:",
      options: [
        "Our team is working on the payment integration today.",
        "Our team are working on the payment integration today.",
        "Our team work on the payment integration today.",
        "Our team is work on the payment integration today.",
      ],
      correctAnswer: 0,
      explanation:
        "US English: 'team' = singular → 'is'. 'Today' = đang làm → Continuous (is working).",
    },
    {
      id: "q6",
      scenario:
        "Báo cáo insight từ analytics: 'The data ___ that 75% of users abandon at step 3.'",
      options: [
        "shows",
        "show",
        "are showing",
        "is showing",
      ],
      correctAnswer: 0,
      explanation:
        "Business English chấp nhận 'data shows' (singular). 'Data show' (plural strict) cũng đúng nhưng ít phổ biến trong client communication.",
    },
    {
      id: "q7",
      scenario:
        "Khen ngợi 1 teammate trong all-hands: câu nào tự nhiên và emotional emphasis tốt nhất?",
      options: [
        "Linh always asks great questions in design reviews.",
        "Linh is always asking great questions in design reviews.",
        "Linh asks always great questions.",
        "Linh is ask great questions.",
      ],
      correctAnswer: 1,
      explanation:
        "Câu B: 'be always + V-ing' nhấn mạnh pattern positive đáng chú ý — phù hợp khi muốn shout-out. Câu A đúng grammar nhưng flat hơn.",
    },
    {
      id: "q8",
      scenario:
        "Push-back lịch sự với client về scope mới: 'We ___ your request, but adding it now would risk the Friday release.'",
      options: [
        "are needing",
        "need",
        "needing",
        "understand",
      ],
      correctAnswer: 3,
      explanation:
        "'Understand' = state verb (Simple), mở đầu push-back diplomatic. Câu A sai (need là state verb, không Continuous).",
    },
    {
      id: "q9",
      scenario:
        "Status report: 'Each engineer ___ their own staging environment, and the team ___ 3 features in parallel this sprint.'",
      options: [
        "has / is shipping",
        "have / are shipping",
        "has / ships",
        "have / ship",
      ],
      correctAnswer: 0,
      explanation:
        "'Each' → singular (has). 'This sprint' = giai đoạn hiện tại → Continuous (is shipping).",
    },
    {
      id: "q10",
      scenario:
        "Email opening: 'I ___ your concerns about the release timeline, and we ___ on a mitigation plan right now.'",
      options: [
        "understand / are working",
        "am understanding / work",
        "understand / work",
        "am understanding / are working",
      ],
      correctAnswer: 0,
      explanation:
        "'Understand' = state verb (Simple). 'Right now' = đang làm (Continuous).",
    },
  ],
};
