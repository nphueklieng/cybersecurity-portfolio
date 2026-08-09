export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
};

export type AwardItem = {
  id: string;
  title: string;
  detail: string;
};

/** Experience and awards taken from resume-2025.pdf — no invented roles. */
export const experience: ExperienceItem[] = [
  {
    id: "fusion",
    role: "Full Stack Web Application Developer",
    organization: "UC Irvine Fusion ICS Project",
    location: "Irvine, CA",
    start: "December 2024",
    end: "Present",
    bullets: [
      "Develop a professional networking and mentorship platform with a team of 15 undergraduate designers and developers.",
      "Implement 10+ application features for networking, mentorship, and career guidance for a prospective user base of 500+ young professionals.",
      "Build with JavaScript, React, Tailwind CSS, Node.js, Express, and PostgreSQL.",
    ],
  },
  {
    id: "honors-research",
    role: "Interactive Systems Research Project",
    organization: "UC Irvine Campuswide Honors Collegium",
    location: "Irvine, CA",
    start: "February 2024",
    end: "August 2024",
    bullets: [
      "Published an interdisciplinary research project to the game studies and humanities scholarly landscape.",
      "Granted the UC Irvine Humanities Core and Undergraduate Research Opportunities Research Paper Award.",
      "Presented research process and results to 300+ Campuswide Honors undergraduates, with a reported 30% increase in research engagement.",
      "Cross-analyzed 30+ scholarly works in a 20-page research paper and online archive on social/cultural intersections in interactive media.",
    ],
  },
  {
    id: "tutor",
    role: "Programming and Robotics Tutor",
    organization: "Mark Keppel High School",
    location: "Alhambra, CA",
    start: "May 2023",
    end: "August 2023",
    bullets: [
      "Facilitated 60+ private tutor sessions; academic improvement reported for over 85% of students.",
      "Coordinated with 7+ interdisciplinary tutors on 100+ hours of frontend and backend lesson plans.",
      "Launched biweekly outreach events for a high school programming community of 50+.",
    ],
  },
];

export const awards: AwardItem[] = [
  {
    id: "urop",
    title: "UCI UROP Research Paper Award",
    detail:
      "UC Irvine Undergraduate Research Opportunity Program Research Paper Award (Humanities Core / undergraduate research recognition).",
  },
];
