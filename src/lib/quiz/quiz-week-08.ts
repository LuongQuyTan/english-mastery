import type { WeeklyQuiz } from "./types";

export const week08Quiz: WeeklyQuiz = {
  week: 8,
  title: "Tổng hợp Week 8 — Phase 1 Tenses Full Review",
  questions: [
    {
      id: "q1",
      scenario:
        "Standup status: 'Hôm nay tôi đang pair với Mai trên payment refactor.' Câu nào tự nhiên nhất?",
      options: [
        "Today I pair with Mai on the payment refactor.",
        "Today I am pairing with Mai on the payment refactor.",
        "Today I have paired with Mai on the payment refactor.",
        "Today I will pair with Mai on the payment refactor.",
      ],
      correctAnswer: 1,
      explanation:
        "'Today + đang làm' = Present Continuous (am pairing). 'Have paired' implies kết quả đã xong, không phải đang làm.",
    },
    {
      id: "q2",
      scenario:
        "Email cho client: 'Chúng tôi cần feedback của bạn trước EOD.' Câu nào đúng?",
      options: [
        "We are needing your feedback before EOD.",
        "We need your feedback before EOD.",
        "We are need your feedback before EOD.",
        "We needing your feedback before EOD.",
      ],
      correctAnswer: 1,
      explanation:
        "'Need' là state verb → KHÔNG dùng Continuous. Luôn ở Present Simple kể cả khi context là 'đang cần'.",
    },
    {
      id: "q3",
      scenario:
        "Báo cáo cho client: 'Team đã ship v3 hôm qua.' Câu nào đúng?",
      options: [
        "Our team has shipped v3 yesterday.",
        "Our team shipped v3 yesterday.",
        "Our team is shipping v3 yesterday.",
        "Our team will ship v3 yesterday.",
      ],
      correctAnswer: 1,
      explanation:
        "'Yesterday' = mốc thời gian cụ thể trong quá khứ → Past Simple. Present Perfect (has shipped) KHÔNG dùng với mốc cụ thể.",
    },
    {
      id: "q4",
      scenario:
        "Incident report mô tả timeline: 'When the alert ___ at 2 AM, team ___ một routine backup.'",
      options: [
        "fired / ran",
        "fired / was running",
        "was firing / ran",
        "fires / runs",
      ],
      correctAnswer: 1,
      explanation:
        "Alert fired = sự kiện điểm (Past Simple với When). Backup = context đang diễn ra (Past Continuous).",
    },
    {
      id: "q5",
      scenario:
        "Báo cáo blocker trong standup: 'Tôi đã chờ API docs từ integration team 4 ngày rồi và chưa nhận được.'",
      options: [
        "I wait for the API docs for 4 days and don't receive them.",
        "I am waiting for the API docs for 4 days and am not receiving them.",
        "I have been waiting for the API docs for 4 days and haven't received them yet.",
        "I waited for the API docs for 4 days and didn't receive them.",
      ],
      correctAnswer: 2,
      explanation:
        "'For 4 days + vẫn đang chờ' → Present Perfect Continuous (have been waiting). 'Yet' + chưa có kết quả → Present Perfect negative (haven't received).",
    },
    {
      id: "q6",
      scenario:
        "Cam kết deadline: 'Trước Friday, team sẽ hoàn tất security review.' Câu nào confident nhất?",
      options: [
        "By Friday, we will complete the security review.",
        "By Friday, we will have completed the security review.",
        "By Friday, we complete the security review.",
        "By Friday, we are completing the security review.",
      ],
      correctAnswer: 1,
      explanation:
        "'By Friday' + hoàn tất TRƯỚC mốc đó → Future Perfect (will have completed). Nhấn rõ deliverable xong trước deadline.",
    },
    {
      id: "q7",
      scenario:
        "Email US English về team đang làm gì: chú ý SV agreement và state verbs.",
      options: [
        "Our team are working on the migration and we are needing your sign-off.",
        "Our team is working on the migration and we need your sign-off.",
        "Our team works on the migration and we need your sign-off.",
        "Our team is work on the migration and we are need your sign-off.",
      ],
      correctAnswer: 1,
      explanation:
        "US English: 'team' = singular → 'is'. 'Need' = state verb → Simple (not 'are needing'). Câu B chuẩn enterprise communication.",
    },
    {
      id: "q8",
      scenario:
        "Retro storytelling — đoạn nào kể chuyện tự nhiên nhất kết hợp 3 thì?",
      options: [
        "Last sprint we ship 4 features. We learning to scope. Next sprint we will ship more.",
        "Last sprint, we delivered 6 of 8 stories. We have learned to scope more realistically. Next sprint, we are going to add buffer time.",
        "Last sprint, we have delivered 6 stories. We learn to scope. Next sprint we delivering more.",
        "Last sprint we are delivering 6 stories. We have been learn to scope. Next sprint we shipping more.",
      ],
      correctAnswer: 1,
      explanation:
        "Câu B đúng mix: Past Simple (delivered) cho recap + Present Perfect (have learned) cho insight + Going to (are going to add) cho plan tương lai.",
    },
    {
      id: "q9",
      scenario:
        "Project update opener: 'Team đã làm việc với khách từ tháng 1, và đến nay đã ship 12 features.'",
      options: [
        "Our team has been partnering with you since January, and so far we have shipped 12 features.",
        "Our team is partnering with you since January, and so far we shipped 12 features.",
        "Our team partners with you since January, and so far we ship 12 features.",
        "Our team partnered with you since January, and so far we have been shipping 12 features.",
      ],
      correctAnswer: 0,
      explanation:
        "'Since January + vẫn đang' → Present Perfect Continuous (has been partnering). 'So far' + kết quả tích lũy → Present Perfect (have shipped).",
    },
    {
      id: "q10",
      scenario:
        "Closing email cho client — câu nào kết hợp state verbs ở Simple + polite Future Continuous tự nhiên nhất?",
      options: [
        "We are understanding your priorities. Will you join the demo?",
        "We understand your priorities and appreciate the partnership. Will you be joining the sprint review on Friday?",
        "We understanding priorities. You joining demo?",
        "We are appreciating partnership. You will be join review?",
      ],
      correctAnswer: 1,
      explanation:
        "'Understand, appreciate' = state verbs ở Simple. 'Will you be joining' = polite enquiry với Future Continuous — chuẩn enterprise closing.",
    },
  ],
};
