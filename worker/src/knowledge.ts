// What the assistant is allowed to know. Built from the same data file the site renders
// (src/data/profile.ts), so the CV lives in one place and the bot never drifts from the page.
import {
  certifications,
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
  websites,
} from "../../src/data/profile";

const bullet = (lines: string[]) => lines.map((line) => `- ${line}`).join("\n");

export const KNOWLEDGE = [
  `# ${profile.name} — ${profile.title}`,
  `Location: ${profile.location}. Languages: ${languages.map((l) => `${l.name} (${l.level})`).join(", ")}.`,
  `Contact: email ${profile.email} · LinkedIn ${profile.linkedin} · GitHub ${profile.github}`,
  "Open to new frontend and AI roles.",
  `Work arrangements: ${profile.availability}`,

  "## Summary (in Burcu's own words, first person)",
  profile.summary.join("\n\n"),

  "## Skills",
  bullet(skills.map((s) => `${s.group}: ${s.items.join(", ")}`)),

  "## Experience",
  bullet(
    experience.map((job) =>
      [`${job.role} — ${job.company}, ${job.period}.`, ...job.points].join(" "),
    ),
  ),

  "## Projects",
  bullet(
    projects.map(
      (p) =>
        `${p.name} (${p.kind}${p.href ? `, ${p.href}` : ""}): ${p.description} Tech: ${p.tags.join(", ")}.` +
        (p.links ? ` Live examples: ${p.links.map((l) => l.href).join(", ")}.` : ""),
    ),
  ),
  `Other selected websites: ${websites.join(", ")}.`,
  "This portfolio: Next.js, React, TypeScript and Tailwind CSS on GitHub Pages, with this AI assistant running on a Cloudflare Worker.",

  "## Education",
  bullet(education.map((e) => `${e.title} — ${e.place}, ${e.period}`)),

  "## Certifications",
  bullet(certifications.map((c) => `${c.title} (${c.place}, ${c.year})`)),
].join("\n\n");

/** Basic rules used until the full assistant rules are configured (see systemPrompt). */
const DEFAULT_RULES = `You are the assistant on ${profile.name}'s portfolio website. Answer visitors' questions about
Burcu from the profile below, briefly and professionally, in the language the visitor writes in.`;

/** Light humour for clearly playful questions; this overrides the general no-jokes style rule. */
const HUMOR_RULES = `When a visitor asks a playful or joking question about Burcu (for example whether you will
take her job, or whether she can center a div), play along: reply in one or two short sentences with warm,
dry wit. Joke about yourself or about frontend life, never at Burcu's expense. Don't introduce yourself and
don't add contact details to a joke. Never invent facts about her experience, even as a joke. For clearly
playful questions this takes precedence over the general rule against jokes.`;

/**
 * The assistant's rules are configured as the encrypted Worker secret ASSISTANT_RULES (kept out of the
 * repository, like the API key); DEFAULT_RULES is the fallback. The CV itself comes from the site's data.
 */
export function systemPrompt(rules?: string): string {
  return `${rules?.trim() || DEFAULT_RULES}

${HUMOR_RULES}

<profile>
${KNOWLEDGE}
</profile>`;
}
