import type { WeeklyQuiz } from "./types";

export const week13Quiz: WeeklyQuiz = {
  week: 13,
  title: "Tổng hợp Week 13 — Would (Politeness & Hypothetical)",
  questions: [
    {
      id: "q1",
      scenario:
        "Email cho client xin clarification — câu nào lịch sự nhất?",
      options: [
        "Send me the spec.",
        "Can you send the spec?",
        "Would you mind sending over the latest spec when you have a moment? Having it by Wednesday would help us scope the remaining work accurately.",
        "I need the spec now.",
      ],
      correctAnswer: 2,
      explanation:
        "'Would you mind + V-ing + softener + business reason' = pattern formal nhất cho client request. 'Can you' OK nhưng casual hơn.",
    },
    {
      id: "q2",
      scenario:
        "Diễn đạt mong muốn / lựa chọn lịch sự trong meeting với client:",
      options: [
        "I want to discuss the timeline.",
        "We need to talk about the timeline.",
        "I would prefer to walk through the revised timeline before we commit to the launch date — would that be workable in our sync this week?",
        "I demand a timeline discussion.",
      ],
      correctAnswer: 2,
      explanation:
        "'I would prefer to + V + invite' = lịch sự bày tỏ preference + collaborative. 'I want' / 'we need' direct hơn; 'I demand' quá pushy.",
    },
    {
      id: "q3",
      scenario:
        "Kể chuyện về thói quen làm việc của team trước khi adopt tool mới — câu nào tự nhiên?",
      options: [
        "Before we adopted Linear, we always use Jira and would track everything manually in spreadsheets, which would slow down planning.",
        "Before we adopted Linear, we would track everything manually in spreadsheets, and planning would routinely take a full day every sprint.",
        "Before we adopted Linear, we tracked manually and slow.",
        "Before Linear, we would tracking everything.",
      ],
      correctAnswer: 1,
      explanation:
        "'Would + V' = thói quen quá khứ (past habit). 'Routinely take' = repeated past pattern. Câu A mix tense; D sai cấu trúc ('would tracking').",
    },
    {
      id: "q4",
      scenario:
        "Email cho client exec đề xuất reschedule meeting — câu nào formal nhất?",
      options: [
        "Can we move the meeting?",
        "Could we move the meeting?",
        "Would it be possible to reschedule our Thursday review to next Tuesday afternoon to give your team additional prep time on the new compliance findings?",
        "Move the meeting.",
      ],
      correctAnswer: 2,
      explanation:
        "'Would it be possible to + V + reasoning that considers client side' = pattern formal nhất cho exec communication.",
    },
    {
      id: "q5",
      scenario:
        "Diễn đạt mong muốn lịch sự (formal alternative to 'I want') trong proposal cho client:",
      options: [
        "I want to propose 2 options.",
        "I would like to propose two options for your consideration, and we are happy to walk through the trade-offs in detail.",
        "I will to propose 2 options.",
        "I am wanting to propose 2 options.",
      ],
      correctAnswer: 1,
      explanation:
        "'I would like to + V' = formal alternative to 'I want'. Phù hợp proposal / formal client comms. 'I want' direct hơn, OK với teammate.",
    },
    {
      id: "q6",
      scenario:
        "Từ chối lịch sự client request mà không hard reject — câu nào tốt nhất?",
      options: [
        "No, we can't add that to this sprint.",
        "We won't add that scope.",
        "We would love to include that in this sprint, but adding it now would push the in-flight commitments to your customers. Would it work to schedule it as the top priority for next sprint?",
        "Not happening.",
      ],
      correctAnswer: 2,
      explanation:
        "Pattern decline: 'We would love to + acknowledge value' + 'but + reason' + 'Would it work to + alternative' = không reject hoàn toàn, đề xuất path forward.",
    },
    {
      id: "q7",
      scenario:
        "Phân biệt: 'We would rather ship Monday' vs 'We want to ship Monday' — sự khác biệt?",
      options: [
        "Nghĩa giống nhau.",
        "'Would rather' = lịch sự bày tỏ preference (open to discussion); 'We want' = direct hơn (statement of desire).",
        "'Would rather' sai grammar.",
        "Cả 2 đều rude.",
      ],
      correctAnswer: 1,
      explanation:
        "'Would rather' = polite preference, mở dialogue. 'Want' direct hơn, OK với teammate, có thể quá direct với client/exec.",
    },
    {
      id: "q8",
      scenario:
        "Escalation gentle cho client — câu nào tốt nhất?",
      options: [
        "Help us now.",
        "Would you be able to help us unblock the API key approval this week? Without it, we won't be able to start the integration sprint on schedule, and we'd hate to push the launch date.",
        "Approve API key now.",
        "You must approve.",
      ],
      correctAnswer: 1,
      explanation:
        "'Would you be able to + V + impact + we'd hate to' = escalation respectful. 'We'd hate to' = soft expression of negative outcome, không sound như threat.",
    },
    {
      id: "q9",
      scenario:
        "Asking for help diplomatically từ peer team — câu nào tự nhiên?",
      options: [
        "Help me debug this.",
        "I need help.",
        "Would anyone on the platform team have 20 minutes today to help me trace a connection timeout in the auth service? Happy to share context async first to make the session efficient.",
        "Debug this for me.",
      ],
      correctAnswer: 2,
      explanation:
        "'Would anyone have + time + context + offer to make efficient' = ask for help respecting their time. Pattern senior-level.",
    },
    {
      id: "q10",
      scenario:
        "Đoạn email kết hợp đề nghị lịch sự + bày tỏ mong muốn + đề xuất alternative cho client — câu nào tốt nhất?",
      options: [
        "Send credentials. Want to ship Monday. Can't push date.",
        "Following up on the launch prep: would you mind confirming the production credentials are ready by Wednesday so we can stay on track? We would prefer to ship on Monday as originally planned, but if your security team needs additional time, we would be open to a Tuesday launch — would either work better for your side?",
        "I need creds Wednesday. I want Monday launch.",
        "Send creds. Monday or Tuesday launch.",
      ],
      correctAnswer: 1,
      explanation:
        "Pattern email diplomatic: 'would you mind + V-ing + business reason' + 'we would prefer ... but ... would be open to + alternative' + 'would either work'. Tone professional senior PM.",
    },
  ],
};
