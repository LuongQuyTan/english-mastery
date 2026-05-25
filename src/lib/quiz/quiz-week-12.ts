import type { WeeklyQuiz } from "./types";

export const week12Quiz: WeeklyQuiz = {
  week: 12,
  title: "Tổng hợp Week 12 — Must / Have to / Need to (Obligation)",
  questions: [
    {
      id: "q1",
      scenario:
        "Diễn đạt nghĩa vụ bên trong (self-imposed, tone urgency) — câu nào tự nhiên?",
      options: [
        "We have to fix this bug.",
        "We must fix this bug before the demo on Thursday — it's blocking the sales team from showing the new flow to the prospect.",
        "We need fix this bug.",
        "We must to fix this bug.",
      ],
      correctAnswer: 1,
      explanation:
        "'Must + V + business reason' = nghĩa vụ self-imposed với urgency. 'Have to' diễn đạt external obligation, 'must' nội tâm hơn.",
    },
    {
      id: "q2",
      scenario:
        "Diễn đạt nghĩa vụ từ external policy của client — câu nào tự nhiên?",
      options: [
        "We must follow your security review process.",
        "We have to follow your security review process before any production deploy — that's part of the signed agreement.",
        "We need follow your security review.",
        "We must to follow your security review.",
      ],
      correctAnswer: 1,
      explanation:
        "'Have to + V' = external obligation (rule, contract, policy). 'Must' cũng OK nhưng 'have to' nhấn mạnh rule from outside.",
    },
    {
      id: "q3",
      scenario:
        "Phân biệt: 'You don't have to attend' vs 'You mustn't attend.' — sự khác biệt?",
      options: [
        "Nghĩa giống nhau.",
        "'Don't have to' = không bắt buộc (optional); 'Mustn't' = cấm không được làm.",
        "'Don't have to' formal hơn.",
        "Cả 2 đều sai.",
      ],
      correctAnswer: 1,
      explanation:
        "Đây là phân biệt RẤT quan trọng. 'Don't have to' = no obligation (vẫn được làm nếu muốn). 'Mustn't' = prohibition (cấm). Sai nghĩa hoàn toàn nếu dùng nhầm.",
    },
    {
      id: "q4",
      scenario:
        "Email cho team về 1 quy tắc bắt buộc — câu nào tone formal phù hợp?",
      options: [
        "Don't share customer data.",
        "You can't share customer data.",
        "Engineers must not share customer data with anyone outside the legal-approved circle, and any access must be logged in the audit trail.",
        "Sharing customer data is bad.",
      ],
      correctAnswer: 2,
      explanation:
        "'Must not + V' = formal prohibition + audit context = policy tone đúng. Câu A,B casual; D không actionable.",
    },
    {
      id: "q5",
      scenario:
        "Giải thích quyết định trong quá khứ — câu nào tự nhiên?",
      options: [
        "We must roll back yesterday.",
        "We had to roll back the deploy yesterday because the new query plan caused a 10x increase in p95 latency within 4 minutes.",
        "We must have to roll back yesterday.",
        "We need to roll back yesterday.",
      ],
      correctAnswer: 1,
      explanation:
        "'Had to + V' = obligation trong quá khứ. 'Must' không có form quá khứ trực tiếp — phải dùng 'had to' cho past obligation.",
    },
    {
      id: "q6",
      scenario:
        "Diplomatic 'soft' obligation cho client — không quá pushy. Câu nào tốt nhất?",
      options: [
        "You must send the credentials by Friday.",
        "Send credentials.",
        "We'll need the production credentials by Friday EOD to stay on track for the Monday cutover — could your IT team send them over when they get a moment?",
        "You have to send credentials now.",
      ],
      correctAnswer: 2,
      explanation:
        "'We'll need + business reason + polite ask' = soft obligation cho client. Câu A,D quá direct cho client comms; B không có context.",
    },
    {
      id: "q7",
      scenario:
        "Câu nào trong compliance doc đúng tone formal?",
      options: [
        "Don't store passwords in plain text.",
        "You can't store passwords plain text.",
        "All passwords must be hashed using bcrypt with at least 12 salt rounds before storage, and plain-text storage is strictly prohibited.",
        "Plain-text passwords are bad.",
      ],
      correctAnswer: 2,
      explanation:
        "'Must + be + V3 + technical spec + explicit prohibition' = pattern compliance doc chuẩn. Câu A,B casual; D vague không actionable.",
    },
    {
      id: "q8",
      scenario:
        "Giải thích trong retro về 1 việc team đã KHÔNG cần làm — câu nào tự nhiên?",
      options: [
        "We didn't must rebuild the auth layer.",
        "We mustn't rebuild the auth layer.",
        "It turned out we didn't have to rebuild the entire auth layer — the legacy adapter pattern was enough to bridge the new API.",
        "We must not have to rebuild auth.",
      ],
      correctAnswer: 2,
      explanation:
        "'Didn't have to + V' = không cần phải làm trong quá khứ (no past obligation). 'Mustn't' = cấm, nghĩa khác hoàn toàn.",
    },
    {
      id: "q9",
      scenario:
        "Trong sprint planning — diễn đạt 1 dependency external (client làm) trước khi team có thể tiếp tục:",
      options: [
        "You must give us approval.",
        "We will need your design approval before we can kick off the implementation sprint — would Friday work for a 30-minute review session?",
        "Give approval.",
        "You have to approve now.",
      ],
      correctAnswer: 1,
      explanation:
        "'We will need + dependency + invite to schedule' = diplomatic frame dependency. Câu A,C,D quá pushy.",
    },
    {
      id: "q10",
      scenario:
        "Scope estimate cho client kết hợp tone đúng cho từng phần — câu nào tốt nhất?",
      options: [
        "You must approve. We have to ship Friday. Must not delay.",
        "Following up on scope: based on the requirements, we will need to add 1 sprint for the compliance work, and we'll need approval on the revised scope by Wednesday to keep the launch on track. The team must not skip the security review for the payment flow — that's a hard requirement from your own policy doc — so we are building it into the critical path. Could we set up a brief call to align?",
        "You must do everything we say.",
        "Scope must change.",
      ],
      correctAnswer: 1,
      explanation:
        "Pattern: 'we will need + scope/dependency' (soft obligation for client side) + 'must not skip + reasoning from policy' (hard rule with justification) + 'could we set up call' (collaborative). Tone đúng cho từng phần.",
    },
  ],
};
