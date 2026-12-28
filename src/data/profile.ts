export const profile = {
  name: "Burcu Ozcan",
  title: "Senior Frontend Developer | AI Engineer",
  location: "Gżira, Malta",
  availability:
    "On-site or hybrid in Malta, remote worldwide, and open to discussing relocation for the right role.",
  email: "burcukizilaslan.05@gmail.com",
  linkedin: "https://www.linkedin.com/in/bkozcan",
  github: "https://github.com/Burcuxx",
  summary: [
    "I'm a Senior Frontend Developer and AI Engineer with over 10 years of experience in web development, including 7+ years specialising in frontend engineering.",
    "In my most recent role at United Remote, I developed features for multiple iGaming brands using a shared design system. Previously, at Proj-e Software Company, I delivered more than 20 large-scale web projects, including e-commerce platforms for brands such as New Balance, Ipekyol and Sporthink.",
    "Beyond frontend development, I build AI-powered applications, including the AI assistant on this website and my ATS CV Checker.",
    "I'm comfortable taking ownership of features from concept to release, working closely with design, product and backend teams. I value clean, maintainable solutions and continuously look for ways to broaden my technical expertise.",
  ],
};

export const stats = [
  { value: "7+", label: "years in frontend engineering" },
  { value: "20+", label: "projects shipped at Proj-e" },
  { value: "AI", label: "assistant built on the Claude API" },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Sass (SCSS)",
      "Bootstrap",
      "shadcn/ui",
      "Material UI",
      "Accessibility",
      "Technical SEO",
      "Responsive design",
      "Jest",
      "Playwright",
    ],
  },
  {
    group: "Design Systems",
    items: ["Design tokens", "Multi-brand theming", "Shared UI libraries"],
  },
  {
    group: "APIs & CMS",
    items: ["REST APIs", "GraphQL", "Directus", "ASP.NET Razor", "WordPress", "OpenCart"],
  },
  {
    group: "Tools",
    items: ["Git", "Nx monorepo", "Jira", "Azure Boards", "DevTools", "Lighthouse", "Figma"],
  },
  {
    group: "AI Tools",
    items: ["Cursor", "GitHub Copilot", "Claude", "ChatGPT"],
  },
  { group: "Methodologies", items: ["Agile", "Scrum", "Waterfall"] },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Senior Frontend Developer",
    company: "United Remote (The Multiple)",
    period: "Feb 2026 – Nov 2026",
    points: [
      "Developed multi-brand iGaming features with React, Next.js, TypeScript and REST APIs.",
      "Built shared React components and design tokens powering distinct themes for multiple brands from one Nx monorepo.",
      "Improved Core Web Vitals through image optimisation, smaller bundles and lighter UI components.",
      "Worked with design, product and backend teams in Scrum sprints on feature delivery, code reviews and technical documentation.",
    ],
  },
  {
    role: "UI/UX Frontend Developer",
    company: "United Remote (The Multiple)",
    period: "Aug 2024 – Jan 2026",
    points: [
      "Turned Figma designs into reusable React components and responsive production interfaces.",
      "Created design tokens, themes and visual assets for multiple brands.",
      "Connected frontend features to backend REST APIs.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Proj-e Software Company",
    period: "Jan 2021 – May 2024",
    points: [
      "Developed frontend interfaces for 20+ Agile and Waterfall projects, including mobile-first e-commerce sites and landing pages.",
      "Translated Figma, Zeplin and Photoshop designs into web pages using HTML, CSS and JavaScript.",
      "Rendered backend data in dynamic e-commerce pages with ASP.NET Razor.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Innevera Interactive",
    period: "Sep 2019 – Jan 2021",
    points: [
      "Built responsive websites from Figma, Zeplin and Photoshop designs; e-commerce accounted for 60% of projects.",
    ],
  },
  {
    role: "Web Operations Manager",
    company: "Hangiacente.com",
    period: "May 2017 – Apr 2019",
    points: [
      "Ran day-to-day web operations end to end: website setup, domains and hosting, CMS content and frontend pages.",
      "Managed all communication between the development team and insurance agency owners, translating business needs into technical requirements and technical details into plain language.",
      "Worked directly with customers, managed their requests and priorities, and trained them to run their own websites.",
    ],
  },
  {
    role: "Web Development Supervisor",
    company: "Suna and İnan Kıraç Foundation, Pera Museum",
    period: "Feb 2016 – Feb 2017",
    points: [
      "Managed accounts and website projects end to end, from planning and stakeholder communication to launch.",
      "Maintained the museum and research institute websites, customising WordPress themes and HTML/CSS layouts.",
    ],
  },
  {
    role: "Application Specialist",
    company: "Kıraça Holding – Karsat",
    period: "Nov 2012 – Feb 2016",
    points: [
      "Maintained corporate websites and intranet content, and built the frontend for KMAG, a monthly digital magazine.",
    ],
  },
  {
    role: "Junior Frontend Developer",
    company: "Smart Tanıtım – Creaturk Digital Marketing Solutions",
    period: "Nov 2011 – Nov 2012",
    points: [],
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  tags: string[];
  href?: string;
  /** Live examples shown as links inside the card (for cards without a single href). */
  links?: { label: string; href: string }[];
  /** Spans the full width of the project grid. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Multi-brand iGaming platform",
    kind: "Design system",
    description:
      "Shared React components built with Tailwind CSS and shadcn/ui, plus design tokens that power distinct brand themes from a single Nx monorepo.",
    tags: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Design tokens", "Nx"],
  },
  {
    name: "E-commerce websites",
    kind: "E-commerce",
    description:
      "Mobile-first online stores built with pure JavaScript, Bootstrap and Sass on an ASP.NET and C# backend. I rendered product and order data with Razor syntax and connected the frontend to REST APIs.",
    tags: ["Vanilla JS", "Bootstrap", "Sass", "ASP.NET", "C#", "Razor", "REST API"],
    links: [
      { label: "ipekyol.com.tr", href: "https://www.ipekyol.com.tr/" },
      { label: "newbalance.com.tr", href: "https://www.newbalance.com.tr/" },
      { label: "sporthink.com.tr", href: "https://www.sporthink.com.tr/" },
    ],
  },
  {
    name: "AI Portfolio Assistant",
    kind: "AI / LLM",
    description:
      "The chat on this site. Suggested questions are answered instantly; typed questions go to Claude through a Cloudflare Worker that keeps the API key secret, grounds every answer in this CV, streams the reply and limits each visitor to 10 questions a day with a Durable Object.",
    tags: [
      "Claude API",
      "Prompt design",
      "Cloudflare Workers",
      "Durable Objects",
      "TypeScript",
      "Streaming",
    ],
    href: "https://github.com/Burcuxx/Burcu-Ozcan-Portfolio/tree/main/worker",
  },
  {
    name: "ATS CV Checker",
    kind: "Web tool",
    description:
      "A free, fully client-side tool that checks whether a CV is ATS-friendly. It parses PDF, DOCX and TXT (including two-column layouts), scores format, structure and content, lists prioritised fixes and matches the CV against a job posting. AI-powered feedback is in progress.",
    tags: ["HTML", "CSS", "Vanilla JS", "pdf.js", "mammoth.js", "Playwright"],
    href: "https://burcuxx.github.io/ats-checker/",
  },
  {
    name: "Social Share",
    kind: "Web app",
    description:
      "Upload a video once, write the title and description, and publish it to YouTube, TikTok and Instagram Reels at the same time. Includes email sign-in, OAuth connections to each platform and automatic token renewal.",
    tags: ["Next.js", "React", "TypeScript", "Node.js", "SQLite", "OAuth"],
    href: "https://github.com/Burcuxx/SocialShare",
  },
  {
    name: "Artworks from Pera Museum",
    kind: "Chrome extension",
    description:
      "A browser extension that brings artworks from the Pera Museum collection into every new tab.",
    tags: ["JavaScript", "Chrome Extensions"],
  },
];

export const websites = [
  "monsternotebook.de",
  "ipekyol.com.tr",
  "newbalance.com.tr",
  "sporthink.com.tr",
  "maximum.com.tr",
  "faiksonmez.com",
];

export const education = [
  { title: "Computer Programming", place: "Istanbul University", period: "2010–2012" },
  {
    title: "Web Design and Programming",
    place: "Profilo Anatolian Technical High School",
    period: "2005–2010",
  },
];

export type CertCategory = "Engineering" | "Compliance" | "Communication";

export const certifications: {
  title: string;
  place: string;
  year: string;
  category: CertCategory;
}[] = [
  { title: "React & Redux", category: "Engineering", place: "Udemy", year: "2025" },
  { title: "JavaScript & Node.js", category: "Engineering", place: "Udemy", year: "2025" },
  { title: "Tailwind CSS", category: "Engineering", place: "Master.dev", year: "2025" },
  {
    title: "CSS Animations and Transitions",
    category: "Engineering",
    place: "Master.dev",
    year: "2025",
  },
  {
    title: "Information Security (EU)",
    category: "Compliance",
    place: "iGaming Academy",
    year: "2024",
  },
  { title: "GDPR", category: "Compliance", place: "iGaming Academy", year: "2024" },
  { title: "RG Foundation Course", category: "Compliance", place: "iGaming Academy", year: "2024" },
  {
    title: "AML/CTF Foundation Course",
    category: "Compliance",
    place: "iGaming Academy",
    year: "2024",
  },
  { title: "Advanced Git", category: "Engineering", place: "Patika.dev", year: "2022" },
  { title: "Bootstrap 4 from A to Z", category: "Engineering", place: "Udemy", year: "2021" },
  { title: "User Experience 101", category: "Engineering", place: "Udemy", year: "2021" },
  {
    title: "Self-Awareness Training",
    category: "Communication",
    place: "Masters Training International",
    year: "2015",
  },
  {
    title: "Information Security Awareness (ISO 27001)",
    category: "Compliance",
    place: "Lostar Bilgi Güvenliği",
    year: "2015",
  },
  {
    title: "Accurate and Effective Speaking",
    category: "Communication",
    place: "Sinerji Eğitim Yönetim Danışmanlığı",
    year: "2014",
  },
  {
    title: "Collaborative Relationship Management",
    category: "Communication",
    place: "Sinerji Eğitim Yönetim Danışmanlığı",
    year: "2014",
  },
  {
    title: "Effective Presentation & Communication Skills",
    category: "Communication",
    place: "Masters Training International",
    year: "2013",
  },
];

export const languages = [
  { name: "Turkish", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
];
