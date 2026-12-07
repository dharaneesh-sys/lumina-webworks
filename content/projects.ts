export type Attribution = "built-in-house" | "client-work" | "co-authored";
export type ProjectStatus = "live" | "in-progress" | "archived";
export type Surface = "web" | "ios" | "android" | "api" | "cli" | "report";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "repo" | "apk";
}

export interface Project {
  slug: string;
  name: string;
  year: number;
  attribution: Attribution;
  lead: "Dharaneesh" | "Devanand" | "Both";
  surfaces: Surface[];
  stack: string[];
  scale: string;
  gates?: string[];
  status: ProjectStatus;
  summary: string;
  /* One honest line about the outcome, used on /work. */
  result: string;
  links: ProjectLink[];
  caseStudy: boolean;
}

/**
 * Only links that resolve are listed. Both APKs and the SAGE demo URL are
 * still pending in the plan (§H9) — add them here once they exist, and the
 * spec sheet picks them up automatically.
 */
export const projects: Project[] = [
  {
    slug: "clutchd-2",
    name: "ClutchD 2.0",
    year: 2026,
    attribution: "built-in-house",
    lead: "Devanand",
    surfaces: ["web", "ios", "android", "api"],
    stack: ["FastAPI", "PostGIS", "Next.js 16", "Expo 58"],
    scale: "4 apps · 1 shared contracts package",
    gates: ["pytest", "ruff", "tsc", "secret-scan"],
    status: "in-progress",
    summary:
      "One account, four roles, four apps — web admin, iOS and Android on a single FastAPI backend.",
    result:
      "Four surfaces, one backend, two native binaries sharing a single contracts package.",
    links: [
      {
        label: "Repository",
        href: "https://github.com/am-devanand/ClutchD-2.0",
        kind: "repo",
      },
    ],
    caseStudy: true,
  },
  {
    slug: "sage",
    name: "SAGE",
    year: 2026,
    attribution: "built-in-house",
    lead: "Devanand",
    surfaces: ["web"],
    stack: ["Next.js 15", "React 19", "Tailwind 4", "TypeScript 5"],
    scale: "15 plants · 14 sectors · 25 peer bands",
    gates: ["50 contract tests", "Vitest"],
    status: "in-progress",
    summary:
      "Industrial carbon graded A–F against 25 sector peers, every factor cited, 50 contract tests.",
    result:
      "A deterministic grading engine where every number traces to a cited factor and a test.",
    links: [
      {
        label: "Repository",
        href: "https://github.com/am-devanand/SAGE",
        kind: "repo",
      },
    ],
    caseStudy: true,
  },
  {
    slug: "securemailscope",
    name: "SecureMailScope",
    year: 2026,
    attribution: "co-authored",
    lead: "Dharaneesh",
    surfaces: ["cli", "report"],
    stack: ["Python", "PCAP", "SMTP", "IMAP", "TLS"],
    scale: "authorised captures only",
    status: "in-progress",
    summary: "Mail transport analysed as evidence rather than opinion.",
    result:
      "A transport analysis that reports what it observed and refuses to state what it didn't.",
    links: [
      {
        label: "Repository",
        href: "https://github.com/dharaneesh-sys/SecureMailScope",
        kind: "repo",
      },
    ],
    caseStudy: true,
  },
];

export interface Experiment {
  name: string;
  line: string;
  href: string;
}

export const experiments: Experiment[] = [
  {
    name: "kavachfuzz-lite",
    line: "A Python fuzzer held to mypy strict with a packaged CLI.",
    href: "https://github.com/dharaneesh-sys/kavachfuzz-lite",
  },
  {
    name: "tn-monsoon-dashboard",
    line: "Real-time monsoon, reservoir and alert data for Tamil Nadu.",
    href: "https://github.com/dharaneesh-sys/tn-monsoon-dashboard",
  },
  {
    name: "email-agent",
    line: "An inbox that ranks what matters and drafts the reply.",
    href: "https://github.com/dharaneesh-sys/email-agent",
  },
  {
    name: "jarvis-rtx",
    line: "A local agent on Ollama and Whisper with an allowlist.",
    href: "https://github.com/am-devanand/jarvis-rtx",
  },
  {
    name: "friday-multiagent",
    line: "Voice, orb and desk HUD across FastMCP and LiveKit.",
    href: "https://github.com/am-devanand/friday-multiagent",
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    throw new Error(`Unknown project: ${slug}`);
  }
  return project;
}

export function nextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  if (!next) {
    throw new Error("No projects configured");
  }
  return next;
}

export const facts = [
  "4 apps, one backend",
  "50 contract tests",
  "mypy strict",
  "PostGIS",
  "iOS + Android",
];
