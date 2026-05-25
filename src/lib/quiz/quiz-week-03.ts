import type { WeeklyQuiz } from "./types";

export const week03Quiz: WeeklyQuiz = {
  week: 3,
  title: "Tổng hợp Week 3 — Present Perfect",
  questions: [
    {
      id: "q1",
      scenario:
        "Status update mở đầu cho client: 'This quarter, our team ___ 12 features and ___ 40 customer-reported bugs.'",
      options: [
        "shipped / resolved",
        "has shipped / has resolved",
        "have shipped / have resolved",
        "is shipping / is resolving",
      ],
      correctAnswer: 1,
      explanation:
        "'This quarter' (chưa kết thúc) + kết quả tích lũy → Present Perfect. 'Team' (US English) = singular → has shipped / has resolved.",
    },
    {
      id: "q2",
      scenario:
        "Client hỏi 'Did you receive my updated spec?' khi bạn vẫn chưa nhận được — câu trả lời nào tự nhiên và đúng tense nhất?",
      options: [
        "No, I didn't receive it yet.",
        "No, I haven't received it yet.",
        "No, I am not receiving it yet.",
        "No, I don't receive it yet.",
      ],
      correctAnswer: 1,
      explanation:
        "'Yet' đi với Present Perfect, không phải Past Simple. 'Haven't received yet' = vẫn chưa nhận, vẫn đang chờ.",
    },
    {
      id: "q3",
      scenario:
        "Giới thiệu kinh nghiệm với client mới: 'I ___ with 5 SaaS clients in the past 3 years.'",
      options: [
        "worked",
        "have worked",
        "am working",
        "was working",
      ],
      correctAnswer: 1,
      explanation:
        "'In the past 3 years' = khoảng kéo dài đến hiện tại + kinh nghiệm tích lũy → Present Perfect.",
    },
    {
      id: "q4",
      scenario:
        "Đoạn nào trong weekly update tự nhiên nhất?",
      options: [
        "On Tuesday, we deployed v3.0 to production. So far this week, we have resolved 14 customer tickets.",
        "On Tuesday, we have deployed v3.0 to production. So far this week, we resolved 14 customer tickets.",
        "On Tuesday, we have deployed v3.0. So far this week, we have been resolving 14 tickets.",
        "Tuesday we deployed v3.0. This week we resolve 14 tickets.",
      ],
      correctAnswer: 0,
      explanation:
        "'On Tuesday' = mốc cụ thể → Past Simple (deployed). 'So far this week' = khoảng kéo dài + đếm kết quả → Present Perfect (have resolved). Mix có chủ đích.",
    },
    {
      id: "q5",
      scenario:
        "Vắng mặt teammate trong standup — câu nào báo cáo tự nhiên nhất khi Mai đang ở khách hàng (chưa quay về)?",
      options: [
        "Mai has been to the customer site this morning.",
        "Mai has gone to the customer site for the integration kickoff.",
        "Mai is gone to the customer site.",
        "Mai went to the customer site this morning.",
      ],
      correctAnswer: 1,
      explanation:
        "'Has gone to' = đã đi và vẫn đang ở đó (chưa về). 'Has been to' ngụ ý đã quay về — không phù hợp khi báo cáo vắng mặt.",
    },
    {
      id: "q6",
      scenario:
        "Client hỏi 'Have you visited our HQ before?' — bạn đã đi 2 lần (đều đã về). Câu trả lời nào tự nhiên?",
      options: [
        "Yes, I have gone there twice last year.",
        "Yes, I have been there twice this year for stakeholder workshops.",
        "Yes, I went there twice last year.",
        "Yes, I am going there twice.",
      ],
      correctAnswer: 1,
      explanation:
        "Báo cáo kinh nghiệm đã trải qua (đã đi, đã về) → 'have been there'. 'Have gone there' sẽ ngụ ý đang ở đó. Câu C grammar đúng nhưng yếu hơn trong việc nhấn kinh nghiệm.",
    },
    {
      id: "q7",
      scenario:
        "Đoạn proposal: '___ we adopted the new code review process in March, our production defect rate ___ by 40%.'",
      options: [
        "For / has dropped",
        "Since / has dropped",
        "Since / dropped",
        "For / dropped",
      ],
      correctAnswer: 1,
      explanation:
        "'Since + mốc cụ thể (March)' đi với Present Perfect. 'Has dropped' nhấn kết quả còn relevant đến hiện tại.",
    },
    {
      id: "q8",
      scenario:
        "Standup update: 'I ___ ___ pushed the auth hotfix — CI is running now.'",
      options: [
        "have / just",
        "just / have",
        "have / yet",
        "still / have",
      ],
      correctAnswer: 0,
      explanation:
        "'Just' đi giữa have/has và V3 (have + just + V3). 'Yet' không dùng trong khẳng định kiểu này.",
    },
    {
      id: "q9",
      scenario:
        "Escalation email — bạn đã chờ approval rất lâu, muốn diplomatic nhấn rằng đã quá hạn. Câu nào tự nhiên nhất?",
      options: [
        "Your security team hasn't shared the API keys yet.",
        "Your security team still hasn't shared the API keys, which is now blocking our cutover scheduled for tomorrow.",
        "Your security team didn't share the API keys yet.",
        "Your security team is not sharing the API keys yet.",
      ],
      correctAnswer: 1,
      explanation:
        "'Still + hasn't/haven't + V3' = vẫn chưa, có chút sốt ruột (lâu rồi mà chưa). Câu A trung tính hơn. Câu B mạnh hơn vì có impact rõ ràng.",
    },
    {
      id: "q10",
      scenario:
        "Câu nào SAI?",
      options: [
        "We have shipped v2.0 last Friday.",
        "We shipped v2.0 last Friday.",
        "We have shipped v2.0 this week.",
        "We have just shipped v2.0.",
      ],
      correctAnswer: 0,
      explanation:
        "'Last Friday' = mốc cụ thể trong quá khứ → BẮT BUỘC Past Simple (shipped). Present Perfect không đi với mốc cụ thể như 'yesterday', 'last X', 'on Monday'.",
    },
  ],
};
