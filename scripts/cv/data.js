// @ts-check
// The CV in both languages. A string is confirmed; { text, toConfirm: true } prints with a
// "[to confirm]" mark until Khue confirms it. Edit here, then run `pnpm cv`.

/** @typedef {string | { text: string; toConfirm: true }} Line */

export const shared = {
  name: "Khue Nguyen",
  email: "khuenguyen.official@gmail.com",
  linkedin: "linkedin.com/in/khue-nguyen-989493308",
  website: "callmekathy.vercel.app",
};

export const cv = {
  en: {
    file: "resume-en.pdf",
    lang: "en",
    name: "Khue Nguyen",
    title: "Test Consultant · Test Planning & Release Testing",
    toConfirm: "[to confirm]",
    headings: {
      summary: "Summary",
      experience: "Experience",
      skills: "Skills",
      certifications: "Certifications & Education",
    },
    summary:
      "Test Consultant at Netcompany with over two years on a large B2B and B2C e-commerce platform, ISTQB Foundation certified. I write test strategies and plans, design and run release, regression and integration tests, and keep the test process documented for the team. My strengths: careful test design, clear defect logs and test reports, and easy communication in English (IELTS 6.5) with developers and clients. Next goal: Senior Tester, with stronger requirements analysis.",
    experience: [
      {
        company: "Netcompany",
        role: "Test Consultant",
        period: "Jan 2025 – Present",
        place: "Vietnam, hybrid",
        bullets: [
          "Write test strategies, test plans and the release test process on Confluence, plus onboarding guides that hand the release test process to new testers",
          "Plan the move of about 3,000 test cases from Jira to the test management tool, organised by domain and sub-domain as the platform splits into microservices",
          "Estimate the work, split it into work packages and assign them across a team of nine testers",
          "Review about 600 regression test cases across 20+ components in one iteration, and follow up with developers and business analysts for test design",
          "Clarify requirements directly with the client and developers, and test an internal AI agent that drafts cases from project data",
        ],
      },
      {
        company: "Netcompany",
        role: "Manual Test Specialist",
        period: "Jun 2024 – Dec 2024",
        place: "Ho Chi Minh City, on-site",
        bullets: [
          "Release testing for a Nordic B2B and B2C e-commerce platform in Scrum, with monthly releases: checkout, product pages, orders, delivery, invoices, returns, user management and login",
          "Integration testing with ERP, CRM, point of sale and scanners; regression, exploratory, negative, cross-browser and responsive testing",
          "Sanity testing after code freeze, then smoke tests on two beta environments and production; defects logged in Jira for release coordination",
        ],
      },
      {
        company: "Vietnam Australia International School · EMG Education · Freelance",
        role: "English Teaching Assistant & Tutor",
        period: "2016 – 2024",
        place: "Ho Chi Minh City",
        bullets: [
          "VAS (2018 – 2023) and EMG Education (2016 – 2018): worked alongside foreign teachers as the link between teachers, students and parents, co-taught lessons and handled class management",
          "Freelance 1:1 English tutor (2016 – 2024): tailored lessons and materials to each student",
        ],
      },
    ],
    skills: [
      {
        label: "Testing",
        items: [
          "Test strategy and planning, test analysis and design, regression, sanity and smoke testing, exploratory and negative testing, integration testing (ERP, CRM, POS), cross-browser and responsive testing, testing AI agents, defect reporting",
        ],
      },
      { label: "Tools", items: ["Jira, Confluence, Excel, test management tools, AI assistants"] },
      { label: "Languages", items: ["English (IELTS 6.5), Vietnamese (native)"] },
    ],
    certifications: [
      {
        name: "ISTQB Certified Tester Foundation Level",
        detail: "Vietnamese Testing Board (VTB) · Oct 2023 · #vtb-fl-20231394",
      },
      { name: "IELTS 6.5", detail: "IDP Education · Dec 2023" },
      { name: "Business Analysis Foundation", detail: "BAC Vietnam · Oct 2022" },
      { name: "B.A. English Language", detail: "Can Tho University · 2012 – 2016 · GPA 3.8/4" },
    ],
  },
  vi: {
    file: "resume-vi.pdf",
    lang: "vi",
    name: "Nguyễn Khuê",
    title: "Test Consultant · Lập kế hoạch & kiểm thử release",
    toConfirm: "[cần xác nhận]",
    headings: {
      summary: "Giới thiệu",
      experience: "Kinh nghiệm",
      skills: "Kỹ năng",
      certifications: "Chứng chỉ & Học vấn",
    },
    summary:
      "Test Consultant tại Netcompany với hơn hai năm làm việc trên một nền tảng thương mại điện tử B2B và B2C lớn, có chứng chỉ ISTQB Foundation. Tôi viết test strategy và test plan, thiết kế và thực hiện kiểm thử release, hồi quy và tích hợp, đồng thời ghi lại quy trình kiểm thử cho cả nhóm. Điểm mạnh: thiết kế test cẩn thận, ghi lỗi và báo cáo kiểm thử rõ ràng, giao tiếp tiếng Anh tốt (IELTS 6.5) với lập trình viên lẫn khách hàng. Mục tiêu tiếp theo: Senior Tester, vững hơn về phân tích yêu cầu.",
    experience: [
      {
        company: "Netcompany",
        role: "Test Consultant",
        period: "01/2025 – nay",
        place: "Việt Nam, hybrid",
        bullets: [
          "Viết test strategy, test plan và quy trình kiểm thử release trên Confluence, cùng tài liệu onboarding để bàn giao quy trình cho người mới",
          "Lên kế hoạch chuyển khoảng 3.000 test case từ Jira sang công cụ quản lý test, sắp xếp theo domain và sub-domain khi nền tảng tách thành microservice",
          "Ước lượng công việc, chia work package và phân công cho nhóm chín tester",
          "Rà soát khoảng 600 test case hồi quy trên hơn 20 component trong một iteration, phối hợp với lập trình viên và BA để thiết kế test",
          "Làm rõ yêu cầu trực tiếp với khách hàng và lập trình viên; kiểm thử một AI agent nội bộ soạn case từ dữ liệu dự án",
        ],
      },
      {
        company: "Netcompany",
        role: "Manual Test Specialist",
        period: "06/2024 – 12/2024",
        place: "TP. Hồ Chí Minh, tại văn phòng",
        bullets: [
          "Kiểm thử release cho một nền tảng thương mại điện tử B2B và B2C ở Bắc Âu theo Scrum, mỗi tháng một release: thanh toán, trang sản phẩm, đơn hàng, giao hàng, hoá đơn, đổi trả, quản lý người dùng và đăng nhập",
          "Kiểm thử tích hợp với ERP, CRM, hệ thống bán hàng tại cửa hàng và máy quét; kiểm thử hồi quy, khám phá, negative, đa trình duyệt và responsive",
          "Sanity test sau code freeze, rồi smoke test trên hai môi trường beta và môi trường thật; ghi lỗi trên Jira cho nhóm điều phối release",
        ],
      },
      {
        company: "Trường Quốc tế Việt Úc · EMG Education · Tự do",
        role: "Trợ giảng & Gia sư tiếng Anh",
        period: "2016 – 2024",
        place: "TP. Hồ Chí Minh",
        bullets: [
          "Trường Quốc tế Việt Úc (2018 – 2023) và EMG Education (2016 – 2018): phối hợp với giáo viên nước ngoài, làm cầu nối giữa giáo viên, học sinh và phụ huynh, đồng giảng dạy và quản lý lớp",
          "Gia sư tiếng Anh 1 kèm 1 (2016 – 2024): thiết kế bài học và tài liệu theo từng học viên",
        ],
      },
    ],
    skills: [
      {
        label: "Kiểm thử",
        items: [
          "Test strategy và kế hoạch test, phân tích và thiết kế test, kiểm thử hồi quy, sanity và smoke, kiểm thử khám phá và negative, kiểm thử tích hợp (ERP, CRM, POS), đa trình duyệt và responsive, kiểm thử AI agent, báo cáo lỗi",
        ],
      },
      { label: "Công cụ", items: ["Jira, Confluence, Excel, công cụ quản lý test, trợ lý AI"] },
      { label: "Ngôn ngữ", items: ["Tiếng Anh (IELTS 6.5), Tiếng Việt (bản ngữ)"] },
    ],
    certifications: [
      {
        name: "ISTQB Certified Tester Foundation Level",
        detail: "Vietnamese Testing Board (VTB) · 10/2023 · #vtb-fl-20231394",
      },
      { name: "IELTS 6.5", detail: "IDP Education · 12/2023" },
      { name: "Business Analysis Foundation", detail: "BAC Vietnam · 10/2022" },
      { name: "Cử nhân Ngôn ngữ Anh", detail: "Đại học Cần Thơ · 2012 – 2016 · GPA 3.8/4" },
    ],
  },
};
