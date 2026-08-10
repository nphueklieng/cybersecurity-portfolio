export const profile = {
  displayName: "Duangchanok Phueklieng",
  legalName: "Duangchanok Phueklieng",
  shortName: "Duangchanok",
  title: "Software engineer, security focus",
  schoolLine: "UC Irvine CS · GPA 3.97",
  tagline:
    "I build authorization for AI agents: who they are, what they can do, and how you shut them down when something goes wrong.",
  seeking: "Looking for a Summer 2027 security or infrastructure internship.",
  location: "Los Angeles",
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
    "CS student at UC Irvine. I got into this work while building agent tooling and realizing access was often just a shared API key. That led me into identity, scoped permissions, approval flows, ledgers, and kill switches.",
    "I also ship product work on campus in React, Node, and Postgres. I care about the boring parts: sessions, rate limits, secrets that never land in git. If you're hiring interns who can own a real piece of a system, email me.",
  ],
  siteUrl: "https://nphueklieng.github.io/cybersecurity-portfolio",
} as const;
