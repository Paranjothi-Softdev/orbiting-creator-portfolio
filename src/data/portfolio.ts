import portrait from "@/assets/Gemini_Generated_Image_wgmr6wgmr6wgmr6w.jpg";
// Edit everything about the portfolio here — components read only from this file.
export const profile = {
  name: "Paranjothi",
  title: "Full Stack Developer & Creative Problem Solver",
  roles: "Full Stack Developer | Frontend Developer",
  intro:
    "I build modern, responsive, and interactive digital experiences by combining clean code, creative thinking, and emerging technologies.",
  education: "MCA Student",
  university: "Sathyabama Institute of Science and Technology",
  interests: ["Full Stack Development", "Frontend Engineering", "Creative Web Development", "Artificial Intelligence"],
  email: "paranjothi.career@gmail.com",
  // Put your PDF at public/resume.pdf and set this to "/resume.pdf".
  photoUrl: portrait,
  resumeUrl: null as string | null,
};

// Public EmailJS browser configuration. Never put an EmailJS private key here.
export const emailjsConfig = {
  serviceId: "service_4hlte3c",
  templateId: "template_8hdajb8",
  publicKey: "qhTJbDbuLqTAp1tlk",
};

export const socials: { name: string; url: string; short: string }[] = [
  { name: "GitHub", url: "https://github.com/Paranjothi-Softdev", short: "GH" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/paranjothi-va/", short: "IN" },
  { name: "Instagram", url: "https://www.instagram.com/", short: "IG" },
  { name: "YouTube", url: "https://www.youtube.com/", short: "YT" },
  { name: "X", url: "https://x.com/", short: "X" },
];

export type SkillCategory = "Frontend" | "Backend" | "Programming" | "Database" | "Tools" | "AI/ML";
export const skills: { category: SkillCategory; items: string[] }[] = [
  { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap", "Framer Motion", "TypeScript"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "Postman"] },
  { category: "Programming", items: ["Python", "Java", "Data Structures"] },
  { category: "Database", items: ["MongoDB", "SQL", "MySQL", "PostgreSQL"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel", "Figma", "Linux", "Docker"] },
  { category: "AI/ML", items: ["NumPy", "pandas", "scikit-learn", "TensorFlow", "Jupyter"] },
];

export type ProjectCategory = "Frontend" | "Full Stack" | "Python" | "AI/ML";
export type Project = {
  title: string; description: string; tech: string[]; categories: ProjectCategory[];
  github: string | null; live: string | null; image?: string | null; features: string[]; hue: number;
};
export const projects: Project[] = [
  {
    title: "Smart Job Application Tracker",
    description: "A responsive job application management platform that helps users organize, track, search, and manage job applications with status-based dashboards and analytics.",
    tech: ["React.js", "JavaScript", "CSS", "LocalStorage", "Recharts"], categories: ["Frontend"],
    github: "https://github.com/Paranjothi-Softdev/Simple_jobtracker", live: "https://simplejobtracker.vercel.app/", image: "/smart-job-tracker-screenshot.jpg", hue: 292,
    features: ["Status-based dashboards", "Search and filtering", "Analytics charts", "Persistent local storage"],
  },
  {
    title: "AI-Based Personal Finance & Expense Intelligence System",
    description: "A smart financial management platform designed to analyze spending patterns, visualize expenses, and provide intelligent financial insights.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "AI API", "Recharts"], categories: ["Full Stack", "AI/ML"],
    github: null, live: null, hue: 232,
    features: ["Spending pattern analysis", "Expense visualisation", "AI-generated insights", "MERN architecture"],
  },
  {
    title: "E-Commerce Web Application",
    description: "A full-stack e-commerce platform featuring product browsing, shopping cart functionality, user authentication, and backend APIs.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"], categories: ["Full Stack"],
    github: null, live: null, hue: 211,
    features: ["Product browsing", "Shopping cart", "User authentication", "REST APIs"],
  },
  {
    title: "Inventory Management System",
    description: "A system for managing inventory records, tracking stock levels, maintaining supplier information, and generating reports.",
    tech: ["Python", "SQL"], categories: ["Python"],
    github: null, live: null, hue: 262,
    features: ["Stock tracking", "Supplier records", "Report generation"],
  },
];

// Add real published articles here; the page shows an empty state until then.
export const articles: { title: string; intro: string; date: string; readTime: string; category: string; url: string }[] = [];

// Add your usernames + profile URLs. Stats only when verified.
export const codingProfiles: { platform: string; username: string | null; url: string | null; description: string }[] = [
  { platform: "LeetCode", username: "ParanjothiCode", url: "https://leetcode.com/u/ParanjothiCode/", description: "Algorithm and data structure practice." },
  { platform: "HackerRank", username: "paranjothigokul", url: "https://www.hackerrank.com/profile/paranjothigokul", description: "Skill challenges in Python and JavaScript." },
  { platform: "CodeChef", username: "paranjothichef", url: "https://www.codechef.com/users/paranjothichef", description: "Competitive programming contests." },
  { platform: "GeeksforGeeks", username: "Paranjothi", url: "https://www.geeksforgeeks.org/profile/paranjotatgo", description: "Problem solving and CS fundamentals." },
];

export const timeline = [
  { label: "Now", title: "MCA — Sathyabama Institute of Science and Technology", text: "Deepening full stack and AI fundamentals." },
  { label: "2021 – 2024", title: "BCA — St. Joseph's College of Arts and Science", text: "Bachelor of Computer Applications, affiliated with Annamalai University." },
  { label: "Building", title: "MERN & Python projects", text: "Finance intelligence, e-commerce, inventory and job tracking apps." },
  { label: "Foundations", title: "Python, JavaScript & Data Structures", text: "Core programming and problem solving." },
];
