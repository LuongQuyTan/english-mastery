import type { WeeklyQuiz } from "./types";

export const week07Quiz: WeeklyQuiz = {
  week: 7,
  title: "Tổng hợp Week 7 — Future Perfect & Future Continuous",
  questions: [
    {
      id: "q1",
      scenario:
        "Email báo lịch cho client: 'Tại 10 AM ngày mai, team sẽ đang chạy demo cho sprint review.' Câu nào tự nhiên nhất?",
      options: [
        "At 10 AM tomorrow, our team will run the demo for sprint review.",
        "At 10 AM tomorrow, our team will be running the demo for sprint review.",
        "At 10 AM tomorrow, our team runs the demo for sprint review.",
        "At 10 AM tomorrow, our team is run the demo for sprint review.",
      ],
      correctAnswer: 1,
      explanation:
        "'At 10 AM tomorrow' = thời điểm cụ thể trong tương lai, action đang diễn ra tại đó → Future Continuous (will be running).",
    },
    {
      id: "q2",
      scenario:
        "Cam kết deadline với client: 'Trước Friday, team sẽ hoàn tất API integration.' Câu nào confident nhất?",
      options: [
        "We will finish the API integration on Friday.",
        "We will have finished the API integration by Friday.",
        "We finish the API integration by Friday.",
        "We are finishing the API integration by Friday.",
      ],
      correctAnswer: 1,
      explanation:
        "'By Friday' + hoàn tất TRƯỚC mốc → Future Perfect (will have finished). Câu A 'on Friday' chỉ nói đúng ngày Friday, không phải trước.",
    },
    {
      id: "q3",
      scenario:
        "Stakeholder update: nhấn mạnh effort team đã đầu tư đến mốc tương lai. Câu nào tốt nhất?",
      options: [
        "By end of November, our team will work on this migration for 9 months.",
        "By end of November, our team will have been working on this migration for 9 months.",
        "By end of November, our team is working on this migration for 9 months.",
        "By end of November, our team works on this migration for 9 months.",
      ],
      correctAnswer: 1,
      explanation:
        "'For 9 months + đến mốc tương lai' = duration liên tục → Future Perfect Continuous (will have been working) — nhấn effort/đầu tư.",
    },
    {
      id: "q4",
      scenario:
        "Email hỏi lịch client lịch sự: 'Bạn có tham gia demo Friday không?' Câu nào phù hợp tone diplomatic?",
      options: [
        "Will you join the demo on Friday?",
        "Will you be joining the demo on Friday?",
        "Do you join the demo on Friday?",
        "You are joining the demo on Friday?",
      ],
      correctAnswer: 1,
      explanation:
        "'Will you be joining' = polite enquiry với Future Continuous — không áp lực client phải commit ngay. Câu A 'will you join' nghe direct/demanding hơn.",
    },
    {
      id: "q5",
      scenario:
        "Câu nào SAI ngữ pháp với time marker tương lai?",
      options: [
        "We will deliver in 2 weeks.",
        "We will deliver by Dec 15.",
        "We will deliver by in 2 weeks.",
        "We will deliver by the end of the month.",
      ],
      correctAnswer: 2,
      explanation:
        "'By in 2 weeks' = sai — KHÔNG kết hợp 'by' với 'in'. Chọn 1: 'in 2 weeks' (sau 2 tuần) HOẶC 'by + mốc cụ thể'.",
    },
    {
      id: "q6",
      scenario:
        "Mệnh đề 'by the time' phải dùng thì gì? 'By the time the client ___ the demo, we ___ ___ all slides ready.'",
      options: [
        "will join / will / have",
        "joins / will / have",
        "joining / are / having",
        "will join / will have / ",
      ],
      correctAnswer: 1,
      explanation:
        "Sau 'by the time' luôn dùng Present Simple (joins). Mệnh đề chính dùng Future Perfect (will have). Common mistake: viết 'will join' sau 'by the time'.",
    },
    {
      id: "q7",
      scenario:
        "Roadmap projection: 'Trước Q2 năm tới, platform sẽ đạt 1 triệu MAU.' Câu nào tự nhiên nhất?",
      options: [
        "By Q2 next year, our platform will scale to 1 million MAUs.",
        "By Q2 next year, our platform will have scaled to 1 million MAUs.",
        "By Q2 next year, our platform scales to 1 million MAUs.",
        "By Q2 next year, our platform is scaling to 1 million MAUs.",
      ],
      correctAnswer: 1,
      explanation:
        "'By Q2 next year' + đạt được mốc cụ thể tại thời điểm đó → Future Perfect (will have scaled). Câu A đúng grammar nhưng yếu hơn — không nhấn 'đạt mốc'.",
    },
    {
      id: "q8",
      scenario:
        "Câu nào SAI với state verb trong context tương lai?",
      options: [
        "By next March, I will have led this account for 2 years.",
        "By next March, I will have been leading this account for 2 years.",
        "By next March, I will have known this client for 2 years.",
        "By next March, I will have been knowing this client for 2 years.",
      ],
      correctAnswer: 3,
      explanation:
        "'Know' là state verb → KHÔNG dùng Continuous (cả Perfect Continuous). Đúng: 'will have known' (Future Perfect). 'Lead' = action verb nên cả 2 dạng đều OK.",
    },
    {
      id: "q9",
      scenario:
        "Roadmap email: 'Throughout next sprint, team ___ design system, và by sprint end chúng tôi ___ ___ 12 components.' Câu nào đúng?",
      options: [
        "will rebuild / will / ship",
        "will be rebuilding / will have / shipped",
        "rebuilds / will / ship",
        "is rebuilding / will be / shipping",
      ],
      correctAnswer: 1,
      explanation:
        "'Throughout next sprint' + kéo dài → Future Continuous (will be rebuilding). 'By sprint end' + hoàn tất → Future Perfect (will have shipped).",
    },
    {
      id: "q10",
      scenario:
        "Sprint planning commitment: chọn câu confident nhất kết hợp Future Perfect + Future Continuous cho client.",
      options: [
        "By Friday demo, we will validate edge cases and we will monitor metrics.",
        "By the time we kick off the demo on Friday, we will have already validated all edge cases, will have deployed to staging, and will be monitoring the metrics live.",
        "By the time we will kick off the demo on Friday, we validate edge cases and monitor metrics.",
        "When we kick off the demo, we validate edge cases and deploy to staging.",
      ],
      correctAnswer: 1,
      explanation:
        "Câu B chuẩn: 'by the time + Present Simple (kick off)' + chuỗi Future Perfect (will have validated/deployed) + Future Continuous (will be monitoring). Câu C sai 'will kick off' sau 'by the time'.",
    },
  ],
};
