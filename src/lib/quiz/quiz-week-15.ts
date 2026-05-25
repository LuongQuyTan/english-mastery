import type { WeeklyQuiz } from "./types";

export const week15Quiz: WeeklyQuiz = {
  week: 15,
  title: "Tổng hợp Week 15 — Hedging Language (Diplomatic Push-Back & Escalation)",
  questions: [
    {
      id: "q1",
      scenario:
        "Báo cáo client về 1 incident chưa root-caused — câu nào diplomatic nhất?",
      options: [
        "The bug is in the auth service.",
        "It seems the bug is in the auth service — we're still confirming with logs and will share the full RCA by EOD tomorrow.",
        "The bug will be in the auth service.",
        "Bug in auth.",
      ],
      correctAnswer: 1,
      explanation:
        "'It seems + clause + still confirming + commit timeline' = hedge + transparent + actionable. Câu A khẳng định khi chưa có evidence — risk tone với client.",
    },
    {
      id: "q2",
      scenario:
        "Estimation cho client mới về deploy time — câu nào diplomatic và accurate nhất?",
      options: [
        "Our deploys take 8 minutes.",
        "Our deploys always take 8 minutes.",
        "Our production deploys typically complete in 8-12 minutes, with about 90% of them finishing inside that window over the last quarter — though larger schema changes can push it to 20.",
        "Our deploys will take 8 minutes.",
      ],
      correctAnswer: 2,
      explanation:
        "'Typically + range + 90% data point + caveat for exception' = hedge cho xu hướng + concrete numbers. Câu A,B,D quá absolute — 1 deploy slow là gãy commit.",
    },
    {
      id: "q3",
      scenario:
        "PR review feedback diplomatic cho teammate — câu nào tốt nhất?",
      options: [
        "This code is bad.",
        "Rewrite this.",
        "This implementation is a bit complex with the nested validation — would it be worth extracting it into a helper so the controller stays focused on routing and we can test the validation in isolation?",
        "Bad code, fix it.",
      ],
      correctAnswer: 2,
      explanation:
        "'A bit + adjective' (intensity hedge) + 'would it be worth + V-ing' (soft suggestion) + reasoning = mentoring tone. Câu A,B,D harsh, không phù hợp PR review.",
    },
    {
      id: "q4",
      scenario:
        "Câu nào OVER-HEDGED (vague, yếu tone)?",
      options: [
        "It seems the deploy may have possibly perhaps tended to maybe slow down a little bit.",
        "It seems the deploy slowed down — average jumped from 8 to 14 minutes over the last week.",
        "The deploy appears to have slowed down based on the last 7 days of metrics.",
        "It looks like the deploy is taking longer than usual.",
      ],
      correctAnswer: 0,
      explanation:
        "Câu A stack 7 hedge (seems + may have + possibly + perhaps + tended to + maybe + a little bit) = vague, không actionable. Một hedge + data cụ thể là pattern chuẩn.",
    },
    {
      id: "q5",
      scenario:
        "Push-back diplomatic với client CTO về architecture decision — câu nào tốt nhất?",
      options: [
        "Your design won't scale.",
        "I disagree with the design.",
        "I wonder if the proposed architecture will hold up at our projected peak traffic given the synchronous calls in the hot path — would it be worth running a load test on a small slice before we commit to the full build?",
        "Bad design.",
      ],
      correctAnswer: 2,
      explanation:
        "'I wonder if + concern + reasoning + would it be worth' = diplomatic push-back chuẩn cho client exec. Câu A,B,D direct disagreement đóng dialogue.",
    },
    {
      id: "q6",
      scenario:
        "Từ chối lịch sự client về scope tăng thêm trong sprint hiện tại — câu nào tốt nhất?",
      options: [
        "We can't take more scope.",
        "No.",
        "Thanks for flagging the export feature — it sounds genuinely valuable. It seems adding it to the current sprint might be a bit risky given the team is already at capacity on the reporting workstream. I wonder if it would work to either include it as the top priority next sprint, or carve out a 2-day spike this week to size it confidently — which option feels better?",
        "Scope is full, ask later.",
      ],
      correctAnswer: 2,
      explanation:
        "Pattern decline diplomatic: acknowledge value + 'It seems + a bit risky + reasoning' + 'I wonder if + 2 alternatives + invite client choice'. Câu A,B,D đóng dialogue ngay.",
    },
    {
      id: "q7",
      scenario:
        "Escalation gentle cho client exec về timeline miss + security finding:",
      options: [
        "We will miss the deadline.",
        "Bad news: launch is delayed.",
        "It appears the recent penetration test surfaced two high-severity findings, and the remediation work is somewhat more involved than our initial assessment suggested. We may not be able to hit the original go-live date without compressing testing in a way that would introduce risk. I'd be inclined to propose either a 10-day extension or a limited launch to internal users first — would you be open to a quick call to align on the path forward?",
        "Launch delayed, deal with it.",
      ],
      correctAnswer: 2,
      explanation:
        "Pattern escalation chuẩn: 'It appears' (hedge findings) + 'somewhat' (intensity hedge) + 'may not be able to' (diplomatic future inability) + 'I'd be inclined to' (preference, không áp đặt) + 'would you be open to' (invite).",
    },
    {
      id: "q8",
      scenario:
        "Phân biệt sức mạnh tone: 'The estimate is optimistic' vs 'The estimate is a little optimistic.' — sự khác biệt?",
      options: [
        "Nghĩa giống nhau.",
        "Câu 1 = direct (OK với teammate, có thể harsh với client/exec); Câu 2 = mềm hơn nhờ 'a little' hedge.",
        "Câu 1 formal hơn câu 2.",
        "Câu 2 sai grammar.",
      ],
      correctAnswer: 1,
      explanation:
        "'A little / a bit' làm mềm tone đáng kể. Critique cho client/exec nên hedge — giữ relationship trong khi vẫn deliver được nội dung.",
    },
    {
      id: "q9",
      scenario:
        "Câu nào KHÔNG phù hợp tone Phase 2 (diplomatic)?",
      options: [
        "It seems the issue is isolated to one tenant.",
        "I wonder if we should validate the assumptions first.",
        "The proposed timeline feels somewhat tight given the dependencies.",
        "Your timeline is impossible — fix it before Friday.",
      ],
      correctAnswer: 3,
      explanation:
        "Câu D direct + command ('fix it') + ultimatum ('before Friday') = không có hedge, không collaborative. 3 câu kia dùng seems / I wonder if / somewhat — đúng pattern hedging.",
    },
    {
      id: "q10",
      scenario:
        "Sandwich push-back đầy đủ cho client trong design review — câu nào tốt nhất?",
      options: [
        "Three-step checkout is bad. Don't do it.",
        "I completely understand the move toward a clearer step-by-step UX, and the new mockups are well thought out. One concern I have is that breaking checkout into three steps might actually increase drop-off for returning users who are used to the current one-page flow. I'd be inclined to propose running a quick A/B test on a small segment before we commit engineering to the rebuild — would you be open to that as a validation step?",
        "Checkout flow won't work.",
        "Three steps too many.",
      ],
      correctAnswer: 1,
      explanation:
        "Sandwich push-back chuẩn: acknowledge ('I completely understand') + 'One concern I have is + might increase drop-off' (hedged concern + specifics) + 'I'd be inclined to propose + A/B test' (alternative) + 'would you be open to' (invite). Pattern senior PM.",
    },
  ],
};
