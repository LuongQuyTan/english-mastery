import type { WeeklyQuiz } from "./types";

export const week02Quiz: WeeklyQuiz = {
  week: 2,
  title: "Tổng hợp Week 2 — Past Simple, Past Continuous, Used to / Would",
  questions: [
    {
      id: "q1",
      scenario:
        "Weekly update mở đầu cho client: 'Last week, we ___ v2.0 to production after a 3-week QA cycle.'",
      options: [
        "shipped",
        "were shipping",
        "used to ship",
        "ship",
      ],
      correctAnswer: 0,
      explanation:
        "Sự kiện hoàn tất tại thời điểm cụ thể (last week, after QA cycle) → Past Simple.",
    },
    {
      id: "q2",
      scenario:
        "Incident report: 'When the alert fired at 2 AM, our team ___ a routine database backup.'",
      options: [
        "ran",
        "was running",
        "is running",
        "has run",
      ],
      correctAnswer: 1,
      explanation:
        "Backup = background đang diễn ra khi alert (foreground event) xảy ra → Past Continuous.",
    },
    {
      id: "q3",
      scenario:
        "Sprint retro tóm tắt — đoạn nào kể chuyện tự nhiên và đúng thì nhất?",
      options: [
        "Initially we plan 5 stories. Meanwhile client requests new feature. Finally we deliver 4.",
        "Initially we planned 5 stories. Meanwhile the client requested a new feature. Finally we delivered 4.",
        "Initially we were planning 5 stories. Meanwhile the client was requesting a new feature.",
        "We plan 5 stories then request then deliver.",
      ],
      correctAnswer: 1,
      explanation:
        "Past Simple cho chuỗi sự kiện đã hoàn tất. Markers (Initially, Meanwhile, Finally) cho timeline rõ.",
    },
    {
      id: "q4",
      scenario:
        "So sánh quy trình deploy hồi xưa với hiện tại: 'Before CI/CD, we ___ manually every Friday afternoon.'",
      options: [
        "deploy",
        "would deploy",
        "are deploying",
        "would be deploying",
      ],
      correctAnswer: 1,
      explanation:
        "Hành động lặp lại trong quá khứ không còn nữa → 'would deploy' (hoặc 'used to deploy' cũng OK).",
    },
    {
      id: "q5",
      scenario:
        "Câu negative nào đúng cho 'Hồi xưa team chưa có dedicated QA'?",
      options: [
        "We didn't used to have a QA team.",
        "We didn't use to have a QA team.",
        "We don't use to have a QA team.",
        "We hadn't used to have a QA team.",
      ],
      correctAnswer: 1,
      explanation:
        "Negative form: 'didn't use to' (bỏ 'd' ở 'use'). Mistake phổ biến: viết 'used to' khi negative.",
    },
    {
      id: "q6",
      scenario:
        "Mô tả 2 workstream song song trong sprint vừa rồi — câu nào đúng nhất?",
      options: [
        "While the backend team refactored the API, the mobile team was preparing the iOS update.",
        "While the backend team was refactoring the API, the mobile team was preparing the iOS update.",
        "When the backend team refactored the API, the mobile team prepared the iOS update.",
        "While the backend team was refactoring the API, the mobile team prepared.",
      ],
      correctAnswer: 1,
      explanation:
        "Sau 'while' → Continuous. Cả 2 hành động song song kéo dài → cả 2 Past Continuous.",
    },
    {
      id: "q7",
      scenario:
        "Mô tả timeline: '___ I was debugging the cache issue, Mai ___ me the new logs.'",
      options: [
        "While / sent",
        "When / sent",
        "While / was sending",
        "When / was sending",
      ],
      correctAnswer: 0,
      explanation:
        "Sau 'while' → Continuous (was debugging). Mai's action = sự kiện điểm chen vào → Past Simple (sent).",
    },
    {
      id: "q8",
      scenario:
        "Báo cáo cho client về kết quả sprint vừa kết thúc:",
      options: [
        "Last sprint, we shipped 3 features and resolved 12 bug reports.",
        "Last sprint, we ship 3 features and resolve 12 bug reports.",
        "Last sprint, we were shipping 3 features and resolving 12 bug reports.",
        "Last sprint, we used to ship 3 features and resolve 12 bug reports.",
      ],
      correctAnswer: 0,
      explanation:
        "Sự kiện hoàn tất tại thời điểm cụ thể (last sprint) → Past Simple. Câu C không tự nhiên vì shipping/resolving là sự kiện hoàn tất, không phải đang diễn ra.",
    },
    {
      id: "q9",
      scenario:
        "Sales pitch về cải tiến: 'Before our automation, your QA team ___ everything manually. Now, you can run the full suite in 15 minutes.'",
      options: [
        "did",
        "was doing",
        "used to do",
        "is doing",
      ],
      correctAnswer: 2,
      explanation:
        "'Used to do' nhấn mạnh thói quen quá khứ KHÔNG CÒN nữa — phù hợp pitch 'before vs after'. Câu A (did) cũng đúng grammar nhưng không nhấn 'không còn' bằng.",
    },
    {
      id: "q10",
      scenario:
        "Mini incident summary mở đầu: 'At 3:45 PM, our monitoring ___ a latency spike while we ___ a routine config update.'",
      options: [
        "detected / were rolling out",
        "was detecting / rolled out",
        "detected / rolled out",
        "is detecting / are rolling out",
      ],
      correctAnswer: 0,
      explanation:
        "Detect = sự kiện điểm (Past Simple). Rolling out = background đang diễn ra (Past Continuous + while).",
    },
  ],
};
