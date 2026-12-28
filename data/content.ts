// EDIT ME: all site text and links live in this file.

export const links = {
  email: "surya.cfes@gmail.com",
  github: "https://github.com/sssurya08",
  linkedin: "", // add your profile URL to show the button
};

export const nav = ["Awards", "Activities", "Experience", "Research", "Projects", "Skills", "Contact"];

export const intro =
  "I am a student interested in the intersection of computer science, mathematics, and finance. I enjoy exploring complex problems, developing technical solutions, and understanding how technology and analytical thinking can be applied to real-world challenges.";

export const awards = [
  { title: "USACO Gold Division", text: "Reached the Gold division of the USA Computing Olympiad.", year: "11th grade" },
  { title: "ACSL All-Star Contest Finalist", text: "Finalist in the American Computer Science League All-Star Contest.", year: "Year" },
  { title: "AP Scholar", text: "Recognized by the College Board for performance on AP Exams.", year: "10th and 11th grade" },
  { title: "Mayor’s Award", text: "Recognized for volunteer work at a temple.", year: "10th grade" },
  { title: "A/B Honor Roll", text: "Named to the honor roll for academic performance.", year: "Year" },
];

export const activities = [
  { name: "Triangle Badminton Club", text: "Participated in badminton training and competitive development." },
  { name: "Computer Science Club", text: "General member participating in school computer science activities." },
  { name: "Kramden", text: "Volunteered with a nonprofit focused on technology access and digital inclusion." },
  { name: "SV Temple", text: "Participated in community volunteering." },
  { name: "Caring Home", text: "Contributed to food fundraising initiatives." },
];

export const experience = [
  {
    org: "LSoft", role: "Intern",
    points: [
      "Worked with databases and Managed File Transfer (MFT).",
      "Gained experience with database handling and integration methods.",
      "Developed an understanding of practical data management workflows.",
    ],
    tags: ["Databases", "Managed File Transfer", "Data integration"],
  },
  {
    org: "Inspirit AI", role: "Winter Intern",
    points: [
      "Collaborated in a cohort to develop a finance-focused NLP/LLM application.",
      "Helped build, test, and refine the application.",
      "Worked on a system designed to analyze tweets and predict stock movements.",
      "Explored the intersection of AI, natural language processing, and financial markets.",
    ],
    tags: ["NLP", "Large language models", "Financial analysis"],
  },
];

export const research = {
  program: "Borlaug Scholars Program",
  title: "Maternal Health in Nepal: Trends, Causes, and Policy Ideas",
  summary: [
    "Conducted research into maternal healthcare in Nepal.",
    "Examined trends, contributing factors, and potential policy solutions.",
    "Authored a research paper exploring maternal health challenges and possible improvements.",
  ],
  pdf: "", // ADD e.g. "/paper.pdf" after placing the file in public/
  details: [
    { label: "Abstract", text: "Nepal has sharply reduced maternal mortality since 1990, yet major gaps remain, especially for poor and rural women. This paper examines the trends and causes behind maternal deaths, the barriers to care, and the risk that the 2025 withdrawal of USAID funding poses to recent gains. It closes with policy ideas centered on sustainable domestic solutions." },
    { label: "Methodology", text: "A review of secondary sources, including government surveys, WHO and UN data, academic research, and news reporting. Delays in care are analyzed with the three delays framework (deciding to seek care, reaching a facility, and receiving treatment), and Nepal is compared with Bhutan, Sri Lanka, and Bangladesh." },
    { label: "Key findings", text: [
      "The maternal mortality ratio fell from an estimated 850 per 100,000 live births in 1990 to 142 in the latest UN estimate, still more than double the global target of fewer than 70.",
      "Facility births rose from 47% in 2011 to about 81% in 2022, with a reported drop to 74% in 2024–25.",
      "Income, education, geography, and gender norms shape access: 66% of the poorest women gave birth in facilities, compared with 98% of the wealthiest.",
      "Policy priorities include domestic funding, postnatal care, rural access, community education, and better health data.",
    ] },
  ],
};

// Leave a URL or screenshot empty ("") to show a placeholder instead.
export const projects = [
  {
    name: "Teen Budget Tracker",
    context: "IB Computer Science SL Internal Assessment",
    points: [
      "Developed a budgeting application designed for teenagers.",
      "Created a graphical user interface.",
      "Implemented features that help users track and manage their finances.",
      "Applied programming and software development concepts to a practical problem.",
    ],
    screenshot: "/budget.png",
    details: "Java desktop app with a Swing interface, built around three classes (TeenBudgetTracker, Month and Transaction). Saves data locally as CSV and works offline.",
    repo: "https://github.com/sssurya08/teen-budget-tracker-ia", demo: "",
    writeup: "https://docs.google.com/document/d/1XCt70yGYp_xz1Je9SZ_rVWxn__2-zcrKmdTB-KUbPDY/view",
  },
  {
    name: "Finance NLP/LLM Application",
    context: "Inspirit AI Winter Internship, team project",
    points: [
      "Collaboratively developed an AI application focused on financial analysis.",
      "Built and tested functionality for analyzing tweets and predicting stock movements.",
      "Helped refine and improve the application.",
    ],
    screenshot: null, // null hides the image area
    details: "Add the models, data, evaluation approach, and your own contribution.",
    repo: "", demo: "", writeup: "",
  },
];

export const skills = [
  { group: "Programming and technical", items: ["Java", "Python", "HTML", "JavaScript", "Database Management"] },
  { group: "Certifications", items: ["Microsoft Office Specialist: Excel Expert"] },
  { group: "Languages", items: ["Tamil: Native", "English: Fluent", "French: Four years of academic study"] },
];
