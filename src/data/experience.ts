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
      "Building a mentorship/networking app with ~15 undergrad designers and developers.",
      "Shipped 10+ features aimed at a few hundred early-career users.",
      "React, Tailwind, Node/Express, PostgreSQL.",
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
      "Honors research on interactive media / game studies; paper + online archive.",
      "UCI Humanities Core / UROP Research Paper Award.",
      "Presented to 300+ Campuswide Honors students (engagement up ~30% after the talk).",
      "Read and cross-analyzed 30+ scholarly sources for a 20-page paper.",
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
      "60+ tutoring sessions; most students improved in the courses we covered.",
      "Planned 100+ hours of lessons with a group of 7+ tutors.",
      "Ran biweekly events for a ~50 person high school programming club.",
    ],
  },
];

export const awards: AwardItem[] = [
  {
    id: "urop",
    title: "UCI UROP Research Paper Award",
    detail: "For the Humanities Core / honors research paper.",
  },
];
