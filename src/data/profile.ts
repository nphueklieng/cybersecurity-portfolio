export const profile = {
  displayName: "Niva Phueklieng",
  legalName: "Duangchanok Phueklieng",
  shortName: "Niva",
  /** Update this string if you prefer a different public title. */
  title: "Security-Focused Software Engineer",
  tagline:
    "I build control planes, identity, and policy systems so AI agents and applications can act with least privilege and clear audit trails.",
  focusAreas: [
    "AI agent security & authorization",
    "Identity, grants, and approvals",
    "Secure full-stack engineering",
    "Systems & infrastructure foundations",
  ],
  location: "Monterey Park / Los Angeles, CA",
  email: "nphueklieng@gmail.com",
  github: "https://github.com/nphueklieng",
  githubHandle: "nphueklieng",
  linkedin: "https://www.linkedin.com/in/niva-duangchanok-phueklieng",
  resumePath: "/resume.pdf",
  /** Phone omitted from the public site by default. Add here if you want it shown. */
  phone: null as string | null,
  education: {
    school: "University of California, Irvine",
    degree: "Bachelor of Science in Computer Science",
    start: "September 2023",
    end: "June 2027",
    gpa: "3.97 / 4.00",
  },
  about: [
    "I'm a Computer Science student at UC Irvine building security-minded software at the intersection of AI systems and traditional engineering: agent identity, capability clearing, policy enforcement, and trustworthy full-stack products.",
    "My recent work centers on making tool-using agents accountable—scoped grants instead of ambient API keys, human approvals for high-risk actions, immutable receipts, and kill-switch style containment. I care about designs that hold up under a threat model, not just demos that look impressive.",
    "Outside of product work, I've contributed to a campus mentorship platform, published undergraduate research through UCI's Campuswide Honors Collegium, and tutored programming and robotics. I'm looking for cybersecurity and security-engineering roles where I can ship real systems with clear ownership of risk.",
  ],
  philosophy: "Curiosity over perfection, every single time.",
  siteUrl: "https://nphueklieng.github.io/cybersecurity-portfolio",
} as const;
