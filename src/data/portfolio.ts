export interface NavItem {
  id: string;
  label: string;
  href: `#${string}`;
}

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  period: string;
  year: string;
  status: "Ongoing" | "Completed";
  scoreLabel: string;
  scoreValue: string;
  scorePercent: number;
  highlight?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName:
  | "code"
  | "database"
  | "barChart"
  | "wrench"
  | "server"
  | "cpu";
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  role: string;
  summary: string;
  impactMetric: string;
  impactLabel: string;
  stack: string[];
  highlights: string[];
  deployment: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: "2026" | "2024";
  category: string;
  credentialNote: string;
  verificationHint: string;
  verificationUrl?: string;
  skillsCovered: string[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://sattwik-portfolio.vercel.app";

export const PROFILE = {
  name: "Sattwik Sinha Mahapatra",
  initials: "SS",
  role: "MCA Student & Aspiring Java Backend Developer",
  headline: "Building reliable software, structured data systems & crisp web experiences.",
  location: "Kolkata, West Bengal, India",
  email: "sattwik211@gmail.com",
  resumeUrl: "/resume.pdf",
  phone: "+91-6289073480",
  phoneHref: "tel:+916289073480",
  availability: "Open to Internships & Entry-Level Roles",
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/sattwik742",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/sattwik2025",
  leetcodeUsername:
    process.env.NEXT_PUBLIC_LEETCODE_USERNAME || "sattwik211",
  summary:
    "Motivated Master of Computer Applications (MCA) student with a strong foundation in programming, data structures, relational databases, and computer science fundamentals. Skilled in Python, Java, SQL, and data analytics tools such as Power BI and Microsoft Excel, with strong analytical and problem-solving abilities and a keen interest in artificial intelligence, data-driven decision-making, and database technologies.",
  focusAreas: [
    "Relational Databases & SQL",
    "AI & Data-Driven Decision Making",
    "Java & Python Engineering",
    "Analytics with Power BI & Excel",
  ],
  quickMetrics: [
    { label: "MCA CGPA", value: "8.19/10", detail: "KIIT · Ongoing" },
    { label: "BCA CGPA", value: "8.07/10", detail: "RCCIIT · 2025" },
    { label: "Certifications", value: "04", detail: "Oracle, Google, SQL, Python" },
    { label: "Club Impact", value: "+20%", detail: "Student engagement" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "education", label: "Education", href: "#education" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "leetcode", label: "LeetCode", href: "#leetcode" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "certificates", label: "Certificates", href: "#certificates" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    shortDegree: "MCA",
    institution: "Kalinga Institute of Industrial Technology",
    period: "2025 – 2027",
    year: "2027",
    status: "Ongoing",
    scoreLabel: "CGPA",
    scoreValue: "8.19/10",
    scorePercent: 81.9,
    highlight:
      "Focusing on advanced DBMS, system design, algorithms, and applied artificial intelligence.",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    shortDegree: "BCA",
    institution: "RCC Institute of Information Technology",
    period: "2022 – 2025",
    year: "2025",
    status: "Completed",
    scoreLabel: "CGPA",
    scoreValue: "8.07/10",
    scorePercent: 80.7,
    highlight:
      "Built core foundations in programming, DBMS, operating systems, and software engineering.",
  },
  {
    id: "class-xii",
    degree: "Higher Secondary (Class XII)",
    shortDegree: "Class XII",
    institution: "Baranagar Narendranath Vidyamandir",
    period: "2021",
    year: "2021",
    status: "Completed",
    scoreLabel: "Score",
    scoreValue: "87.4%",
    scorePercent: 87.4,
  },
  {
    id: "class-x",
    degree: "Secondary (Class X)",
    shortDegree: "Class X",
    institution: "Baranagore Ramkrishna Mission Ashrama High School",
    period: "2019",
    year: "2019",
    status: "Completed",
    scoreLabel: "Score",
    scoreValue: "88.57%",
    scorePercent: 88.57,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    iconName: "code",
    description: "Core programming languages for application logic and scripting.",
    skills: ["Java (SE)", "Python (Basic)"],
  },
  {
    id: "database",
    title: "Database",
    iconName: "database",
    description: "Schema modeling, normalization, and structured SQL querying.",
    skills: ["PostgreSQL", "Relational Databases"],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    iconName: "barChart",
    description: "Turning structured datasets into clear, actionable insights.",
    skills: ["Power BI", "Microsoft Excel"],
  },
  {
    id: "tools",
    title: "Development Tools",
    iconName: "wrench",
    description: "Version control workflows and daily engineering environment.",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    id: "platforms",
    title: "Platforms",
    iconName: "server",
    description: "Operating environments and modern static/full-stack hosting.",
    skills: ["Linux", "Netlify", "Vercel"],
  },
  {
    id: "core",
    title: "Core Subjects",
    iconName: "cpu",
    description: "Academic computer science fundamentals powering reliable systems.",
    skills: [
      "Data Structures & Algorithms",
      "OOPS",
      "DBMS",
      "Computer Networks",
      "Operating Systems",
      "Software Engineering",
      "System Design",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "kdevs-club-website",
    title: "K{devs} Coding Club Website",
    badge: "Live Project",
    role: "Design & Front-End Development",
    summary:
      "Designed and developed a responsive coding club website to centralize resources, event updates, and member recruitment, increasing student engagement by 20% by improving information accessibility and streamlining recruitment workflows. Built with cross-device responsiveness across desktop, tablet, and mobile and deployed on Netlify.",
    impactMetric: "+20%",
    impactLabel: "Student engagement increase",
    stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    highlights: [
      "Centralized learning resources, club announcements, and upcoming event updates in one structured portal.",
      "Streamlined member recruitment workflows to improve information accessibility for students.",
      "Engineered responsive layouts verified across desktop, tablet, and mobile viewports.",
      "Deployed on Netlify for fast, reliable static hosting and continuous updates.",
    ],
    deployment: "Netlify",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "oracle-ai-db",
    title: "Oracle AI Database Certified Foundations Associate",
    issuer: "Oracle",
    date: "July 2026",
    year: "2026",
    category: "Database & AI",
    credentialNote:
      "Foundational certification covering modern relational database architecture, SQL concepts, and AI-assisted database capabilities within the Oracle ecosystem.",
    verificationHint:
      "Official credential verification link can be configured in src/data/portfolio.ts once shared publicly.",
    skillsCovered: ["Relational Databases", "Oracle Database", "SQL", "AI Foundations"],
  },
  {
    id: "google-prompting-essentials",
    title: "Google Prompting Essentials",
    issuer: "Google",
    date: "July 2026",
    year: "2026",
    category: "Applied AI",
    credentialNote:
      "Completed Google's structured prompting curriculum focused on writing clear, iterative prompts to accelerate analytical, writing, and problem-solving workflows.",
    verificationHint:
      "Official certificate URL can be attached in src/data/portfolio.ts for direct one-click verification.",
    skillsCovered: ["Prompt Engineering", "Structured Thinking", "AI Workflows"],
  },
  {
    id: "sql-basic",
    title: "SQL (Basic) Certificate",
    issuer: "HackerRank",
    date: "June 2024",
    year: "2024",
    category: "Database",
    credentialNote:
      "Validated foundational proficiency in SQL querying including filtering, aggregations, sorting, and relational table joins.",
    verificationHint:
      "Skill assessment badge completed in June 2024. Add the public credential link in src/data/portfolio.ts.",
    skillsCovered: ["SQL Queries", "Joins & Aggregations", "Relational Logic"],
  },
  {
    id: "crash-course-python",
    title: "Crash Course on Python",
    issuer: "Google / Coursera",
    date: "April 2024",
    year: "2024",
    category: "Programming",
    credentialNote:
      "Hands-on introduction to Python syntax, control flow, data structures, functions, and automation fundamentals for problem solving.",
    verificationHint:
      "Completed in April 2024. Attach the shareable Coursera verification URL in src/data/portfolio.ts.",
    skillsCovered: ["Python Fundamentals", "Data Structures", "Scripting"],
  },
];

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: SITE_URL,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    jobTitle: "MCA Student",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Kalinga Institute of Industrial Technology",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "RCC Institute of Information Technology",
      },
    ],
    knowsAbout: [
      "Java",
      "Python",
      "SQL",
      "PostgreSQL",
      "Relational Databases",
      "Power BI",
      "Microsoft Excel",
      "Data Structures and Algorithms",
      "DBMS",
      "System Design",
      "Artificial Intelligence",
    ],
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  };
}
