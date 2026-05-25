import type { WeeklyQuiz } from "./types";

export const week04Quiz: WeeklyQuiz = {
  week: 4,
  title: "Tổng hợp Week 4 — Present Perfect Continuous",
  questions: [
    {
      id: "q1",
      scenario:
        "Báo cáo client về workstream team đang đầu tư nhiều thời gian: 'Our team ___ ___ on the multi-tenant refactor for the past 5 sprints.'",
      options: [
        "has / worked",
        "has been / working",
        "is / working",
        "have been / working",
      ],
      correctAnswer: 1,
      explanation:
        "'For the past 5 sprints' + workstream vẫn đang chạy + nhấn thời lượng đầu tư → Present Perfect Continuous. 'Team' (US) = singular → has been working.",
    },
    {
      id: "q2",
      scenario:
        "Phân biệt: client hỏi 'How's the staging issue investigation going?' — câu nào tự nhiên nhất khi team vẫn đang điều tra?",
      options: [
        "We have investigated for 18 hours.",
        "We have been investigating the issue for the past 18 hours and are now zeroing in on the connection pool.",
        "We investigated the issue for 18 hours.",
        "We are investigating the issue for 18 hours.",
      ],
      correctAnswer: 1,
      explanation:
        "Action vẫn đang tiếp diễn + focus vào duration → Present Perfect Continuous. 'Have investigated' ngụ ý đã xong rồi.",
    },
    {
      id: "q3",
      scenario:
        "Đoạn báo cáo trend cho client: 'We ___ ___ an increase in mobile signups lately, with a 22% week-over-week growth.'",
      options: [
        "have / seen",
        "have been / seeing",
        "are / seeing",
        "saw / lately",
      ],
      correctAnswer: 1,
      explanation:
        "'Lately' + trend kéo dài đến hiện tại → Present Perfect Continuous. Past Simple + 'lately' không tự nhiên.",
    },
    {
      id: "q4",
      scenario:
        "Standup update: 'I ___ ___ debugging this race condition all morning.'",
      options: [
        "have / been",
        "am / been",
        "have / /",
        "had / been",
      ],
      correctAnswer: 0,
      explanation:
        "Cấu trúc: have/has + been + V-ing. 'All morning' = thời lượng kéo dài, action vẫn đang → Present Perfect Continuous.",
    },
    {
      id: "q5",
      scenario:
        "Câu nào SAI?",
      options: [
        "I have been knowing your CTO for 3 years.",
        "I have known your CTO for 3 years.",
        "I have been investigating the bug for 3 hours.",
        "I have been working with this client for 18 months.",
      ],
      correctAnswer: 0,
      explanation:
        "'Know' là state verb → CHỈ dùng Present Perfect đơn giản (have known), KHÔNG dùng Continuous. State verbs (know, understand, believe, need) không có dạng Perfect Continuous.",
    },
    {
      id: "q6",
      scenario:
        "Phân biệt 'We have shipped 5 features' vs 'We have been shipping features all quarter'.",
      options: [
        "Nghĩa giống hệt nhau",
        "Câu 1 = nhấn kết quả đếm được; Câu 2 = nhấn quá trình kéo dài",
        "Câu 1 = nhấn quá trình; Câu 2 = nhấn kết quả",
        "Cả 2 đều sai grammar",
      ],
      correctAnswer: 1,
      explanation:
        "Present Perfect (đếm) → nhấn KẾT QUẢ (5 features). Present Perfect Continuous → nhấn QUÁ TRÌNH (shipping liên tục cả quarter). Đếm số dùng Perfect, không Continuous.",
    },
    {
      id: "q7",
      scenario:
        "Push-back diplomatic với client về việc thiếu thông tin — câu nào tự nhiên và đúng grammar nhất?",
      options: [
        "We have been needing the API keys since Monday.",
        "We have needed the API keys since Monday, and the delay is now blocking our Friday deployment.",
        "We are needing the API keys since Monday.",
        "We need the API keys since Monday.",
      ],
      correctAnswer: 1,
      explanation:
        "'Need' là state verb → 'have needed' (Perfect đơn giản), KHÔNG 'have been needing'. Câu B thêm impact rõ ràng để escalation hiệu quả.",
    },
    {
      id: "q8",
      scenario:
        "Đoạn nào trong weekly update mix tense tốt nhất?",
      options: [
        "This sprint, we have shipped 4 features. We have been investigating a staging issue all week. On Wednesday, we rolled back the suspect deploy. We haven't isolated the root cause yet.",
        "This sprint we ship 4 features. We are investigating a staging issue. Wednesday we rollback. We don't isolate root cause yet.",
        "This sprint we have been shipping 4 features. We have investigated a staging issue. We will roll back. We have not been isolating.",
        "This sprint we have shipped 4 features yesterday. We are investigating since Monday.",
      ],
      correctAnswer: 0,
      explanation:
        "Câu A: Perfect cho deliverables đếm được (have shipped 4 features) + Perfect Continuous cho quá trình (have been investigating) + Past Simple cho mốc cụ thể (On Wednesday rolled back) + Perfect negative + 'yet'. Mix có chủ đích.",
    },
    {
      id: "q9",
      scenario:
        "Client hỏi 'How long have you been monitoring the new service?' — câu trả lời nào tự nhiên và đúng grammar?",
      options: [
        "We have monitored it for 2 weeks.",
        "We have been monitoring it since the launch on January 15.",
        "We monitor it for 2 weeks.",
        "We are monitoring it since January.",
      ],
      correctAnswer: 1,
      explanation:
        "Trả lời câu hỏi 'How long have you been doing X' → match bằng Perfect Continuous + 'since/for'. Câu B thêm context cụ thể (mốc launch).",
    },
    {
      id: "q10",
      scenario:
        "Câu nào dùng 'have' với 2 nghĩa khác nhau ĐÚNG nhất?",
      options: [
        "Our team has been having a dedicated SRE since January.",
        "Our team has had a dedicated SRE since January, and we have been having weekly architecture reviews with them ever since.",
        "Our team have a dedicated SRE since January.",
        "Our team is having a dedicated SRE since January.",
      ],
      correctAnswer: 1,
      explanation:
        "'Have' nghĩa sở hữu (own) = state → Perfect đơn giản (has had). 'Have' nghĩa experience/conduct (meeting, review) → Continuous OK (have been having). Câu B kết hợp đúng cả 2 nghĩa.",
    },
  ],
};
