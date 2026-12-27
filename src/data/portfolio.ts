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
  iconName: "code" | "layout" | "database" | "wrench" | "cpu";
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
  embedUrl?: string;
  credentialId?: string;
  skillsCovered: string[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://sattwik-portfolio.netlify.app";

export const PROFILE = {
  name: "Sattwik Sinha Mahapatra",
  initials: "SS",
  role: "MCA Student & Aspiring Software Engineer",
  headline:
    "Strong CS fundamentals, responsive web engineering & growing full-stack toolkit.",
  location: "Kolkata, West Bengal, India",
  email: "sattwik211@gmail.com",
  resumeUrl: "/resume.pdf",
  phone: "+91-6289073480",
  phoneHref: "tel:+916289073480",
  availability: "Open to Entry-Level Roles & Internships",
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/sattwik742",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/sattwik2025",
  leetcodeUsername:
    process.env.NEXT_PUBLIC_LEETCODE_USERNAME || "sattwik211",
  summary:
    "Master of Computer Applications (MCA) student with a solid foundation in Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networking. Hands-on experience in building and deploying responsive websites using HTML, CSS, JavaScript, and Git. Seeking an entry-level role to apply strong CS fundamentals and a fast-growing technical toolkit to real-world engineering problems.",
  focusAreas: [
    "Data Structures & Algorithms",
    "Relational Databases (PostgreSQL, MySQL, Oracle)",
    "Responsive Frontend Engineering",
    "Java & Python Development",
  ],
  quickMetrics: [
    { label: "MCA CGPA", value: "8.19", detail: "KIIT · 2025 – Ongoing" },
    { label: "BCA CGPA", value: "8.07", detail: "RCCIIT · 2022 – 2025" },
    { label: "Certifications", value: "05", detail: "HackerRank & Coursera" },
    { label: "Club Impact", value: "+20%", detail: "Student engagement" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "education", label: "Education", href: "#education" },
  { id: "skills", label: "Skills", href: "#skills" },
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
    period: "2025 – Ongoing",
    year: "2027",
    status: "Ongoing",
    scoreLabel: "CGPA",
    scoreValue: "8.19",
    scorePercent: 81.9,
    highlight:
      "Deepening expertise in Data Structures & Algorithms, DBMS, Operating Systems, Computer Networking, and Software Engineering.",
  },
  {
    id: "bca",
    degree: "Bachelor's of Computer Applications (BCA)",
    shortDegree: "BCA",
    institution: "RCC Institute of Information Technology",
    period: "2022 – 2025",
    year: "2025",
    status: "Completed",
    scoreLabel: "CGPA",
    scoreValue: "8.07",
    scorePercent: 80.7,
    highlight:
      "Built strong core foundations in Java, Python, OOP, relational databases, and web application development.",
  },
  {
    id: "class-xii",
    degree: "Higher Secondary (Class XII)",
    shortDegree: "Class XII",
    institution: "Baranagar Narendranath Vidyamandir",
    period: "2019 – 2021",
    year: "2021",
    status: "Completed",
    scoreLabel: "Percentage",
    scoreValue: "87.40%",
    scorePercent: 87.4,
  },
  {
    id: "class-x",
    degree: "Secondary (Class X)",
    shortDegree: "Class X",
    institution: "Baranagore Ramakrishna Mission Ashrama High School",
    period: "2019",
    year: "2019",
    status: "Completed",
    scoreLabel: "Percentage",
    scoreValue: "88.57%",
    scorePercent: 88.57,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    iconName: "code",
    description: "Core programming languages for logic, problem solving, and scripting.",
    skills: ["Java", "Python"],
  },
  {
    id: "frontend",
    title: "Frontend",
    iconName: "layout",
    description: "Building responsive, accessible, modular web interfaces.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "databases",
    title: "Databases",
    iconName: "database",
    description: "Relational modeling, SQL querying, and database management.",
    skills: ["PostgreSQL", "MySQL", "Oracle"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    iconName: "wrench",
    description: "Version control, containerization, OS environments, and cloud deployment.",
    skills: ["Git", "GitHub", "Linux", "Docker", "VS Code", "Vercel", "Netlify"],
  },
  {
    id: "core",
    title: "CS Fundamentals",
    iconName: "cpu",
    description: "Core computer science foundations powering reliable software systems.",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networking",
      "Software Engineering",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "kdevs-club-website",
    title: "Coding Club Website — K{devs}",
    badge: "Live Project",
    role: "Design, Development & Deployment",
    summary:
      "Designed, developed, and maintained a responsive website with modular components centralizing club resources, event updates, and member recruitment. Boosted student engagement by 20% by making information easier to find and streamlining the recruitment process, deployed continuously on Vercel.",
    impactMetric: "+20%",
    impactLabel: "Student engagement boost",
    stack: ["HTML", "CSS", "JavaScript", "Git", "Vercel"],
    highlights: [
      "Designed, developed, and maintained a responsive website with modular components centralizing club resources, event updates, and member recruitment.",
      "Boosted student engagement by 20% by making information easier to find and streamlining the recruitment process.",
      "Managed version control and continuous deployment through Vercel ensuring reliable performance across desktop, tablet, and mobile.",
      "Collaborated with club stakeholders to gather requirements, take initiative on feature updates, and deliver a user-focused digital platform.",
    ],
    deployment: "Vercel",
    liveUrl: "https://k-devs-club.vercel.app/",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "java-basic",
    title: "Java (Basic) Certificate",
    issuer: "HackerRank",
    date: "Dec 2026",
    year: "2026",
    category: "Programming",
    credentialId: "3fbb2de79ade",
    verificationUrl: "https://www.hackerrank.com/certificates/3fbb2de79ade",
    embedUrl: "https://www.hackerrank.com/certificates/iframe/3fbb2de79ade",
    credentialNote:
      "Validated foundational proficiency in Java syntax, classes, object-oriented principles, data structures, and core exception handling.",
    verificationHint:
      "Official HackerRank certificate ID 3fbb2de79ade — preview live or open on HackerRank.",
    skillsCovered: ["Java", "OOP", "Classes & Interfaces", "Problem Solving"],
  },
  {
    id: "python-basic",
    title: "Python (Basic) Certificate",
    issuer: "HackerRank",
    date: "Dec 2026",
    year: "2026",
    category: "Programming",
    credentialId: "6f16e0b7398e",
    verificationUrl: "https://www.hackerrank.com/certificates/6f16e0b7398e",
    embedUrl: "https://www.hackerrank.com/certificates/iframe/6f16e0b7398e",
    credentialNote:
      "Assessed core Python competencies covering scalar types, operators, control flow, collections, functions, and modular problem solving.",
    verificationHint:
      "Official HackerRank certificate ID 6f16e0b7398e — preview live or open on HackerRank.",
    skillsCovered: ["Python", "Collections", "Control Flow", "Algorithms"],
  },
  {
    id: "css-basic",
    title: "CSS (Basic) Certificate",
    issuer: "HackerRank",
    date: "Dec 2024",
    year: "2024",
    category: "Frontend",
    credentialId: "fb11cbbd3c44",
    verificationUrl: "https://www.hackerrank.com/certificates/fb11cbbd3c44",
    embedUrl: "https://www.hackerrank.com/certificates/iframe/fb11cbbd3c44",
    credentialNote:
      "Demonstrated practical styling fundamentals including selectors, box model, cascading specificity, flexbox/grid layouts, and responsive design.",
    verificationHint:
      "Official HackerRank certificate ID fb11cbbd3c44 — preview live or open on HackerRank.",
    skillsCovered: ["CSS", "Layouts", "Responsive Styling", "Selectors"],
  },
  {
    id: "sql-basic",
    title: "SQL (Basic) Certificate",
    issuer: "HackerRank",
    date: "June 2024",
    year: "2024",
    category: "Databases",
    credentialId: "36b2cd5d4dfc",
    verificationUrl: "https://www.hackerrank.com/certificates/36b2cd5d4dfc",
    embedUrl: "https://www.hackerrank.com/certificates/iframe/36b2cd5d4dfc",
    credentialNote:
      "Validated foundational proficiency in SQL querying including filtering, aggregations, sorting, grouping, and relational table joins.",
    verificationHint:
      "Official HackerRank certificate ID 36b2cd5d4dfc — preview live or open on HackerRank.",
    skillsCovered: ["SQL", "Joins", "Aggregations", "Relational Queries"],
  },
  {
    id: "crash-course-python",
    title: "Crash Course on Python by Google",
    issuer: "Coursera · Google",
    date: "April 2024",
    year: "2024",
    category: "Programming",
    credentialId: "CTHXMTAKAFKT",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/certificate/CTHXMTAKAFKT",
    credentialNote:
      "Hands-on Google curriculum covering Python syntax, loops, strings, lists, dictionaries, object-oriented basics, and automation scripting.",
    verificationHint:
      "Official Coursera credential ID CTHXMTAKAFKT — Coursera blocks iframe embedding, so open the verified link directly.",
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
      "HTML",
      "CSS",
      "JavaScript",
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "Docker",
      "Git",
      "GitHub",
      "Linux",
      "Vercel",
      "Netlify",
      "Data Structures and Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networking",
      "Software Engineering",
    ],
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  };
}
