export const profile = {
  displayName: "Niva Phueklieng",
  legalName: "Duangchanok Phueklieng",
  shortName: "Niva",
  title: "UC Irvine CS",
  roleLine: "Security-minded software engineer",
  specialty: "Authorization · Agent identity · Audit & containment",
  tagline:
    "I design authorization, audit trails, and containment for systems that act on a user’s behalf—especially agent and tool runtimes.",
  seeking: "Open to security-minded SWE and AppSec internships.",
  location: "Los Angeles, CA",
  email: "nphueklieng@gmail.com",
  github: "https://github.com/nphueklieng",
  githubHandle: "nphueklieng",
  linkedin: "https://www.linkedin.com/in/niva-duangchanok-phueklieng",
  resumePath: "/resume.pdf",
  phone: null as string | null,
  education: {
    school: "University of California, Irvine",
    degree: "B.S. Computer Science",
    start: "2023",
    end: "2027",
    gpa: "3.97",
  },
  about: [
    "I’m a CS student at UC Irvine interested in security engineering: how systems authenticate, authorize, and leave a trail when something goes wrong.",
    "Lately that has meant agent identity, scoped capabilities instead of shared API keys, approval workflows, and kill-switch style containment. I also ship ordinary product work—React/Node apps, Postgres, Docker—and I care that the boring parts (sessions, rate limits, deploy hygiene) are done carefully.",
    "I’ve built mentorship software with a campus team, written undergraduate research through the Campuswide Honors Collegium, and tutored programming.",
    "I’m seeking security-minded software engineering and AppSec internships where I can own a concrete piece of a system end to end.",
  ],
  agentRiskNote:
    "How I think about agent risk: identity → scoped capability → human approval when needed → immutable receipt → revoke / kill.",
  siteUrl: "https://nphueklieng.github.io/cybersecurity-portfolio",
} as const;
