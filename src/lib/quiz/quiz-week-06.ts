import type { WeeklyQuiz } from "./types";

export const week06Quiz: WeeklyQuiz = {
  week: 6,
  title:
    "Tổng hợp Week 6 — Will, Going to, Present Continuous & Simple for Future",
  questions: [
    {
      id: "q1",
      scenario:
        "Client vừa Slack báo critical bug. Reply nào tone phù hợp nhất?",
      options: [
        "We are going to investigate later today.",
        "We'll investigate right away and update you within 15 minutes.",
        "We investigate now.",
        "We are investigating tomorrow morning.",
      ],
      correctAnswer: 1,
      explanation:
        "Quyết định reactive ngay khi nhận tin → 'will' (We'll). 'Going to' implies có plan trước, không phù hợp tình huống vừa nhận tin.",
    },
    {
      id: "q2",
      scenario:
        "Sprint planning: 'Next sprint, we ___ migrate the auth service. We ___ scope out the work in tomorrow's planning meeting at 10 AM.'",
      options: [
        "will / will",
        "are going to / are scoping",
        "migrate / scope",
        "are migrating / will scope",
      ],
      correctAnswer: 1,
      explanation:
        "'Are going to migrate' = plan đã có cho sprint. 'Are scoping' = meeting đã arranged ở 10 AM (Present Continuous cho future arrangement).",
    },
    {
      id: "q3",
      scenario:
        "Release notes formal: 'Version 4.1 ___ live at 14:00 UTC on November 21.'",
      options: [
        "will go",
        "is going to go",
        "goes",
        "is going",
      ],
      correctAnswer: 2,
      explanation:
        "Schedule cố định trên release calendar → Present Simple ('goes live'). Tone formal, neutral nhất cho release notes.",
    },
    {
      id: "q4",
      scenario:
        "Diplomatic push-back về scope mới: câu nào tone tốt nhất?",
      options: [
        "We won't add the new scope.",
        "We probably won't be able to add the new scope without pushing the date.",
        "We don't add the new scope.",
        "We are not adding the new scope.",
      ],
      correctAnswer: 1,
      explanation:
        "'Probably won't' (word order đúng: adverb TRƯỚC won't) + giải thích trade-off = diplomatic. Câu A 'won't' cứng làm tone đối đầu hơn.",
    },
    {
      id: "q5",
      scenario:
        "Status email: 'I ___ ___ the security team at 2 PM Wednesday to walk through findings.'",
      options: [
        "will / meet",
        "am / meeting",
        "meet / /",
        "am going to / meet",
      ],
      correctAnswer: 1,
      explanation:
        "Meeting đã arranged với security team + có thời gian cụ thể (2 PM Wed) → Present Continuous cho future ('am meeting').",
    },
    {
      id: "q6",
      scenario:
        "Cam kết mạnh cho security finding — câu nào phù hợp?",
      options: [
        "We might fix the security issue.",
        "We will probably fix the security issue.",
        "We will definitely address the finding before release.",
        "We possibly will fix it.",
      ],
      correctAnswer: 2,
      explanation:
        "Security finding = không thể hedge → 'will definitely' cho cam kết mạnh. 'Address the finding' = tone professional.",
    },
    {
      id: "q7",
      scenario:
        "Engineer nhìn dashboard thấy memory leak: 'Looking at the memory chart, the pod ___ ___ ___ within 30 minutes.'",
      options: [
        "will / crash / /",
        "is / going to crash / /",
        "crashes / / /",
        "is / crashing / /",
      ],
      correctAnswer: 1,
      explanation:
        "Dự đoán dựa trên evidence hiện tại (memory chart đang thấy) → 'is going to crash'. Đây là use case kinh điển của 'going to' với evidence.",
    },
    {
      id: "q8",
      scenario:
        "Reminder team về event định kỳ: 'Our sprint retrospective ___ every other Friday at 4 PM Pacific.'",
      options: [
        "is happening",
        "will happen",
        "runs",
        "is going to run",
      ],
      correctAnswer: 2,
      explanation:
        "Recurring event cố định trên calendar → Present Simple ('runs'). Pattern lặp lại đều đặn không dùng 'will' hay 'going to'.",
    },
    {
      id: "q9",
      scenario:
        "Hedged estimate cho client: 'Based on current velocity, we ___ ___ ___ all 8 stories — I'll confirm at Wednesday's standup.'",
      options: [
        "will / definitely / complete",
        "will / most likely / complete",
        "complete / most likely / will",
        "are going to / certainly / complete",
      ],
      correctAnswer: 1,
      explanation:
        "'Most likely' (~80-90% confident) phù hợp với 'I'll confirm' — chưa cam kết tuyệt đối nhưng confident. 'Definitely' over-commit; 'are going to' kém phù hợp với context estimation.",
    },
    {
      id: "q10",
      scenario:
        "Trong status email tổng hợp tuần tới, đoạn nào dùng future forms TỐT NHẤT?",
      options: [
        "We will refactor auth. I will meet client. The demo will be at 3.",
        "We are going to refactor auth next sprint. I am meeting the client at 10 AM tomorrow. The demo starts at 3 PM Friday. We will most likely have v1 ready by EOM.",
        "We refactor auth. I meet client. Demo happens.",
        "We are refactoring auth. I will be meeting client. The demo is going to start at 3.",
      ],
      correctAnswer: 1,
      explanation:
        "Câu B dùng đúng từng form: 'going to' cho plan, Present Continuous cho meeting đã arranged, Present Simple cho schedule cố định, 'most likely' cho hedged estimate.",
    },
  ],
};
