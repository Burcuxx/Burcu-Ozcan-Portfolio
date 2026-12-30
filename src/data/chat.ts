import { profile } from "./profile";

/*
 * Suggested questions with pre-written answers. The chat shows these instantly in the
 * browser without calling the AI, so the most common questions are free and always
 * accurate. Every answer must be backed by the CV (src/data/profile.ts).
 * The first few are shown up front; the rest sit behind "More questions".
 */
export const faq: { question: string; answer: string }[] = [
  {
    question: "What does Burcu specialise in?",
    answer:
      "Burcu is a Senior Frontend Developer with over 10 years of experience in web development, including 7+ years in frontend engineering. Her core stack is React, Next.js, TypeScript and Tailwind CSS, with a strong focus on design systems, accessibility and performance.",
  },
  {
    question: "Which projects can I see live?",
    answer: [
      "Live sites she built the frontend for:",
      "• Ipekyol: https://www.ipekyol.com.tr/",
      "• New Balance: https://www.newbalance.com.tr/",
      "• Sporthink: https://www.sporthink.com.tr/",
      "• Maximum: https://www.maximum.com.tr/",
      "• Monster Notebook: https://www.monsternotebook.de/",
    ].join("\n"),
  },
  {
    question: "Is she open to new roles?",
    answer: `Yes. Burcu is open to new roles. She is based in ${profile.location}, works on-site, hybrid or remotely worldwide, and is open to discussing relocation for the right role. She works in Turkish and English.`,
  },
  {
    question: "What is her tech stack?",
    answer: [
      "• Frontend: React, Next.js, TypeScript, JavaScript, HTML5, CSS3",
      "• Styling: Tailwind CSS, Sass (SCSS), Bootstrap, shadcn/ui, Material UI",
      "• APIs & CMS: REST, GraphQL, Directus, ASP.NET Razor, WordPress, OpenCart",
      "• Testing: Jest",
      "• Design systems: design tokens, multi-brand theming, shared UI libraries",
      "• AI: Claude API, Cursor, GitHub Copilot, ChatGPT",
      "• Tools: Git, Nx monorepo, Figma, Lighthouse, Jira, Azure Boards",
    ].join("\n"),
  },
  {
    question: "How can I contact her?",
    answer: `You can contact Burcu by email at ${profile.email} or on LinkedIn: ${profile.linkedin}`,
  },
  {
    question: "Where has she worked?",
    answer: [
      "Most recent first:",
      "• United Remote (The Multiple): Senior Frontend Developer, and before that UI/UX Frontend Developer (2024–2026)",
      "• Proj-e Software Company: Frontend Developer (2021–2024)",
      "• Innevera Interactive: Frontend Developer (2019–2021)",
      "• Hangiacente.com: Web Operations Manager (2017–2019)",
      "• Pera Museum (Suna and İnan Kıraç Foundation): Web Development Supervisor (2016–2017)",
      "• Kıraça Holding – Karsat: Application Specialist (2012–2016)",
      "She started as a Junior Frontend Developer at Creaturk Digital Marketing Solutions in 2011.",
    ].join("\n"),
  },
  {
    question: "Does she have e-commerce experience?",
    answer:
      "Yes. At Proj-e she built the frontend for 20+ projects, many of them mobile-first online stores on an ASP.NET and C# backend, using JavaScript, Bootstrap, Sass and Razor with REST APIs. Live examples include ipekyol.com.tr, newbalance.com.tr and sporthink.com.tr.",
  },
  {
    question: "How does she work with designers?",
    answer:
      "Closely. As a UI/UX Frontend Developer she turned Figma designs into reusable React components and responsive production interfaces, and created design tokens, themes and visual assets for multiple brands. Earlier she also worked from Zeplin and Photoshop designs.",
  },
  {
    question: "Does she care about accessibility and performance?",
    answer:
      "Yes, both are core to her work: semantic, accessible HTML, responsive layouts and technical SEO. On the iGaming platform she improved Core Web Vitals through image optimisation, smaller bundles and lighter UI components, and she uses Lighthouse and browser DevTools to measure the results.",
  },
  {
    question: "How does she work in a team?",
    answer:
      "She works with design, product and backend teams in Scrum sprints and takes part in code reviews. She has taken client briefs, presented demos and led frontend stand-ups when leads were unavailable. She communicates clearly with both technical and non-technical people.",
  },
  {
    question: "What is the ATS CV Checker?",
    answer:
      "A free tool Burcu built that checks whether a CV is ATS-friendly. It runs entirely in the browser, so files never leave the user's device. It reads PDF, DOCX and TXT (including two-column layouts), scores format, structure and content, lists prioritised fixes and compares the CV with a job posting. Try it: https://burcuxx.github.io/ats-checker/",
  },
  {
    question: "Does she use AI tools?",
    answer:
      "Yes, and she builds with AI too. She made this assistant with the Claude API and is developing a CV tailoring tool with LangGraph. Cursor, GitHub Copilot, Claude and ChatGPT are part of her daily workflow.",
  },
  {
    question: "What is her education?",
    answer: [
      "• Computer Programming, Istanbul University (2010–2012)",
      "• Web Design and Programming, Profilo Anatolian Technical High School (2005–2010)",
      "Recent courses include React & Redux, JavaScript & Node.js (Udemy, 2025), Tailwind CSS and CSS Animations (Master.dev, 2025).",
    ].join("\n"),
  },
  {
    question: "Which languages does she speak?",
    answer: "Turkish (native) and English (professional working proficiency).",
  },
];

/** How many suggestions to show before "More questions". */
export const FAQ_INITIAL = 6;
