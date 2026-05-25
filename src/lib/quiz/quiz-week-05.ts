import type { WeeklyQuiz } from "./types";

export const week05Quiz: WeeklyQuiz = {
  week: 5,
  title:
    "Tổng hợp Week 5 — Past Perfect, Past Perfect Continuous, Reported Speech",
  questions: [
    {
      id: "q1",
      scenario:
        "Post-mortem mở đầu: 'By the time the on-call engineer joined the call, the alert ___ ___ ___.'",
      options: [
        "has already cleared",
        "had already cleared",
        "was already clearing",
        "already cleared",
      ],
      correctAnswer: 1,
      explanation:
        "Alert đã clear TRƯỚC khi engineer join → Past Perfect (had already cleared). 'By the time' là tín hiệu mạnh.",
    },
    {
      id: "q2",
      scenario:
        "Giải thích lý do rollback cho client: 'We rolled back at 14:27 because the new release ___ ___ a regression in the payment flow.'",
      options: [
        "had introduced",
        "introduced",
        "was introducing",
        "has introduced",
      ],
      correctAnswer: 0,
      explanation:
        "Regression xảy ra TRƯỚC rollback → Past Perfect (had introduced) làm rõ thứ tự nguyên nhân-hệ quả.",
    },
    {
      id: "q3",
      scenario:
        "Câu nào nhấn EFFORT/duration tốt nhất khi pitch sự chuẩn bị của team?",
      options: [
        "By the launch, we worked on this for 4 months.",
        "By the launch, we had worked on this for 4 months.",
        "By the launch, we had been working on this for 4 months.",
        "By the launch, we were working on this for 4 months.",
      ],
      correctAnswer: 2,
      explanation:
        "'Had been working' (Past Perfect Continuous) nhấn mạnh effort liên tục kéo dài, phù hợp tone showcase công sức.",
    },
    {
      id: "q4",
      scenario:
        "Câu nào SAI trong reported speech?",
      options: [
        "The PM said they had completed UAT.",
        "Engineering confirmed they would deploy the next day.",
        "The client mentioned they had been waiting for the diagram.",
        "She said she has finished the migration yesterday.",
      ],
      correctAnswer: 3,
      explanation:
        "Reporting verb 'said' (past) + 'yesterday' → backshift: phải là 'had finished the migration the day before'. Hỗn hợp Present Perfect + 'yesterday' đã sai cả về backshift và logic time marker.",
    },
    {
      id: "q5",
      scenario:
        "Mô tả thứ tự sự kiện rõ ràng: 'After the QA team ___ the full regression, we ___ to production.'",
      options: [
        "had completed / deployed",
        "completed / had deployed",
        "had completed / had deployed",
        "complete / deploy",
      ],
      correctAnswer: 0,
      explanation:
        "'After' + Past Perfect (việc xong trước) → Past Simple (việc làm tiếp). Đây là pattern chuẩn cho sequence rõ ràng.",
    },
    {
      id: "q6",
      scenario:
        "Status email trích dẫn standup hôm qua: 'In yesterday's standup, Nam said he ___ ___ the cache issue ___ Monday and ___ have a fix ready ___ EOD.'",
      options: [
        "had been / investigating / since / would / by",
        "has been / investigating / since / will / by",
        "was / investigating / from / will / at",
        "had / investigated / since / would / at",
      ],
      correctAnswer: 0,
      explanation:
        "Reporting verb past → backshift: 'has been investigating' → 'had been investigating' (Past Perfect Continuous nhấn duration). 'Will' → 'would'.",
    },
    {
      id: "q7",
      scenario:
        "Câu negative đúng cho 'Cho tới khi security team approve, chúng tôi không release':",
      options: [
        "We didn't release until the security team had approved.",
        "We didn't released until the security team approved.",
        "We don't release until the security team has approved.",
        "We hadn't released until the security team had approved.",
      ],
      correctAnswer: 0,
      explanation:
        "'Until' + Past Perfect (condition đã được đáp ứng) + Past Simple negative ('didn't release'). Pattern cho compliance/quality gate trong quá khứ.",
    },
    {
      id: "q8",
      scenario:
        "Trong incident report, câu nào timeline RÕ NHẤT?",
      options: [
        "We deployed. Errors happened. We rolled back.",
        "At 14:00 we deployed v3.2. At 14:18 monitoring detected errors. Investigation showed the new build had introduced a regression. We rolled back at 14:27.",
        "We were deploying v3.2 yesterday. Then errors. Then rollback.",
        "We deploy v3.2 then errors then rollback at 14:27.",
      ],
      correctAnswer: 1,
      explanation:
        "Câu B có timestamps + đúng thì: Past Simple cho events chính, Past Perfect (had introduced) cho nguyên nhân xảy ra trước.",
    },
    {
      id: "q9",
      scenario:
        "Direct: 'We will have the prototype ready by Friday.' — Reported đúng nhất:",
      options: [
        "The vendor said they will have the prototype ready by Friday.",
        "The vendor said they would have the prototype ready by Friday.",
        "The vendor said they had had the prototype ready by Friday.",
        "The vendor said they had the prototype ready by Friday.",
      ],
      correctAnswer: 1,
      explanation:
        "Will → would trong reported speech. Cấu trúc 'would + V nguyên mẫu' (have).",
    },
    {
      id: "q10",
      scenario:
        "Báo cáo team mệt mỏi sau sprint: 'By Friday evening, the team ___ ___ production issues ___ 5 straight days.'",
      options: [
        "had / been firefighting / for",
        "had / firefighting / for",
        "was / firefighting / since",
        "have / been firefighting / for",
      ],
      correctAnswer: 0,
      explanation:
        "Past Perfect Continuous ('had been firefighting') nhấn duration kéo dài + 'for + duration' (5 straight days). Phù hợp tone giải thích trạng thái mệt.",
    },
  ],
};
