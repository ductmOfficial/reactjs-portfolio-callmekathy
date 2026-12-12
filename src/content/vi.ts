import type { Content } from "./types";

export const vi: Content = {
  lang: "vi",
  name: "Nguyễn Khuê",
  role: "Test Consultant",
  nav: [
    { id: "experience", title: "Kinh nghiệm" },
    { id: "how-i-work", title: "Cách mình làm" },
    { id: "skills", title: "Kỹ năng" },
    { id: "certifications", title: "Chứng chỉ" },
    { id: "contact", title: "Liên hệ" },
  ],
  resumeUrl: "/resume-vi.pdf",
  labels: {
    downloadCv: "Tải CV",
    getInTouch: "Liên hệ",
    linkedin: "LinkedIn",
    email: "Email",
    language: "Ngôn ngữ",
    toConfirm: "[cần xác nhận]",
    builtBy: "Xây dựng bởi",
    passed: "passed",
    running: "running",
    grade: "Điểm",
    cv: "CV",
    darkTheme: "Giao diện tối",
    menu: "Các mục",
  },
  hero: {
    status: "Test Consultant · Netcompany · TP. Hồ Chí Minh",
    tagline: "Mình kiểm thử để phần mềm đáng tin cậy.",
    intro:
      "Mình lập kế hoạch và thực hiện kiểm thử release cho một nền tảng thương mại điện tử B2B và B2C lớn, từ ghi chú test đầu tiên đến smoke test trên môi trường thật, và giải thích những gì tìm được bằng lời dễ hiểu cho lập trình viên lẫn khách hàng. Có chứng chỉ ISTQB, tiếng Anh lưu loát.",
  },
  stats: [
    { value: "2+ năm", label: "Kiểm thử phần mềm" },
    { value: "15+", label: "Release đã kiểm thử" },
    { value: "34/40", label: "ISTQB Foundation" },
    { value: "8 năm", label: "Giáo dục tiếng Anh" },
  ],
  career: {
    kicker: "Kinh nghiệm",
    title: "Hành trình",
    aside: "Từ lớp học tiếng Anh đến kiểm thử phần mềm.",
    items: [
      {
        period: "10/2016 – 08/2018",
        org: "EMG Education",
        role: "Trợ giảng tiếng Anh tiểu học",
        place: "TP. Hồ Chí Minh",
        status: "passed",
        summary:
          "Hỗ trợ giáo viên nước ngoài tại trường công lập, phiên dịch giữa giáo viên, học sinh và phụ huynh, quản lý hồ sơ lớp.",
      },
      {
        period: "08/2018 – 06/2023",
        org: "Trường Quốc tế Việt Úc",
        role: "Trợ giảng tiếng Anh tiểu học",
        place: "TP. Hồ Chí Minh",
        status: "passed",
        summary:
          "Cầu nối giữa giáo viên nước ngoài, học sinh và phụ huynh; đồng giảng dạy và quản lý lớp.",
      },
      {
        period: "06/2024 – 12/2024",
        org: "Netcompany",
        role: "Manual Test Specialist",
        place: "TP. Hồ Chí Minh, tại văn phòng",
        status: "passed",
        summary:
          "Kiểm thử release cho một nền tảng thương mại điện tử B2B và B2C ở Bắc Âu: thanh toán, trang sản phẩm, đơn hàng, hoá đơn và đổi trả, kết nối với ERP, CRM, hệ thống bán hàng tại cửa hàng và máy quét.",
      },
      {
        period: "01/2025 – nay",
        org: "Netcompany",
        role: "Test Consultant",
        place: "Việt Nam, hybrid",
        status: "running",
        summary:
          "Test strategy, test plan và quy trình kiểm thử release cho cùng nền tảng; lên kế hoạch chuyển khoảng 3.000 test case khi hệ thống tách thành microservice; ước lượng và chia work package cho nhóm chín tester.",
      },
    ],
    note: "Song song, dạy kèm tiếng Anh 1 kèm 1 từ 2016 đến 2024.",
  },
  howIWork: {
    kicker: "Cách mình làm",
    title: "Chuẩn bị, thực thi, phát hành",
    aside: "Mục tiêu tiếp theo: Senior Tester, rèn thêm kỹ năng phân tích yêu cầu.",
    steps: [
      {
        title: "Chuẩn bị",
        text: "Với mỗi release, mình lập danh sách case, đọc từng case, viết test note, hỏi lập trình viên chỗ chưa rõ, rồi gắn test case có sẵn hoặc viết test case mới.",
      },
      {
        title: "Thực thi",
        text: "Mình test ngay khi case sẵn sàng cho kiểm thử nội bộ. Đạt thì chuyển sang business test, lỗi thì trả về bug fixing kèm mô tả lỗi rõ ràng trên Jira.",
      },
      {
        title: "Phát hành",
        text: "Sau code freeze, khoảng ba ngày sanity test, rồi smoke test trên hai môi trường beta và môi trường thật.",
      },
    ],
  },
  skills: {
    kicker: "Kỹ năng",
    title: "Hộp công cụ",
    groups: [
      {
        label: "Kiểm thử",
        items: [
          "Test strategy & kế hoạch test",
          "Phân tích & thiết kế test",
          "Regression, sanity & smoke",
          "Kiểm thử khám phá",
          "Kiểm thử tích hợp (ERP, CRM, POS)",
          "Kiểm thử negative",
          "Đa trình duyệt & responsive",
          "Kiểm thử AI agent",
          "Báo cáo lỗi",
        ],
      },
      {
        label: "Công cụ",
        items: ["Jira", "Confluence", "Excel", "Công cụ quản lý test", "Trợ lý AI"],
      },
      {
        label: "Ngôn ngữ",
        items: ["Tiếng Anh · IELTS 6.5", "Tiếng Việt · bản ngữ", "Giao tiếp với khách hàng"],
      },
    ],
  },
  certifications: {
    kicker: "Chứng chỉ",
    title: "Chứng chỉ & học vấn",
    items: [
      {
        name: "ISTQB Certified Tester Foundation Level",
        issuer: "Vietnamese Testing Board",
        date: "10/2023",
        grade: "34/40",
      },
      { name: "IELTS 6.5", issuer: "IDP Education", date: { text: "12/2023", toConfirm: true } },
      { name: "Business Analysis Foundation", issuer: "BAC Vietnam", date: "10/2022" },
      {
        name: "Cử nhân Ngôn ngữ Anh",
        issuer: "Đại học Cần Thơ",
        date: "2012 – 2016",
        grade: "3.8/4",
      },
    ],
  },
  contact: {
    kicker: "Liên hệ",
    title: "Cùng trò chuyện nhé.",
    text: "Bạn có dự án cần kiểm thử kỹ lưỡng, hay chỉ muốn chào hỏi? Hộp thư của mình luôn mở.",
    interest: "Ngoài giờ làm, mình thích khám phá những nơi mới và hát karaoke cùng bạn bè.",
  },
};
