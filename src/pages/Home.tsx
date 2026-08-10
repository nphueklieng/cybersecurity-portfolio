import { ExternalLink } from "@/components/ExternalLink";
import { ProjectCard } from "@/components/ProjectCard";
import { awards, experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { featuredProjects, flagshipProjects, supportingProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { assetUrl } from "@/lib/assets";

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Summer 2027 internship (portfolio)",
)}`;

const nameParts = profile.displayName.toUpperCase().split(" ");
const heroFirstLine = nameParts[0];
const heroSecondLine = nameParts.slice(1).join(" ");

export function Home() {
  useDocumentTitle();

  return (
    <div>
      <section
        id="hero"
        className="relative z-[1] flex min-h-[calc(100svh-60px)] flex-col items-center justify-center px-6 py-16 text-center"
        aria-labelledby="hero-heading"
      >
        <h1 id="hero-heading" className="hero-name fu d1">
          {heroFirstLine}
          <br />
          {heroSecondLine}
        </h1>

        <p className="hero-sub fu d2">{profile.title}</p>

        <div className="fu d3 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="btn btn-primary">
            View Work ↓
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
        </div>

        <div className="fu d4 stats-row">
          <div className="stat-item">
            <span className="stat-num">{profile.education.gpa}</span>
            <span className="stat-label">GPA at UC Irvine</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{featuredProjects.length}</span>
            <span className="stat-label">Featured projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">2027</span>
            <span className="stat-label">Summer internship target</span>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="page-section" id="about" aria-labelledby="about-heading">
        <p className="section-label">[ About me ]</p>
        <h2 id="about-heading" className="section-title">
          Hello!
        </h2>

        <div className="mt-8 grid gap-10 md:grid-cols-[1.25fr_0.85fr] md:items-start">
          <div className="about-text">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p>{profile.tagline}</p>
            <a href="#contact" className="btn btn-ghost mt-2">
              Say hello →
            </a>
          </div>

          <aside className="about-panel">
            <p className="text-[11px] tracking-[0.2em] text-[var(--text-dim)] uppercase">
              Currently
            </p>
            <p className="text-[15px] text-white">{profile.education.degree}</p>
            <p className="text-[13px] text-[var(--text-dim)]">{profile.education.school}</p>
            <p className="mt-4 text-[13px] text-[var(--color-role)]">{profile.seeking}</p>
            <p className="text-[12px] text-[var(--text-muted)]">{profile.location}</p>
          </aside>
        </div>
      </section>

      <hr className="divider" />

      <section className="page-section" id="experience" aria-labelledby="experience-heading">
        <p className="section-label">[ Work history ]</p>
        <h2 id="experience-heading" className="section-title">
          Experience
        </h2>
        <p className="section-desc">
          Campus product work, research, and teaching that shaped how I build systems.
        </p>

        <div>
          {experience.map((item) => (
            <article key={item.id} className="exp-item">
              <p className="exp-date">
                {item.start} - {item.end}
              </p>
              <div>
                <h3 className="exp-company">
                  {item.organization}
                  <span className="text-[var(--text-dim)]"> ({item.location})</span>
                </h3>
                <p className="exp-role">{item.role}</p>
                {item.bullets.map((bullet) => (
                  <p key={bullet} className="exp-desc mb-2">
                    {bullet}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

        {awards.length > 0 ? (
          <div className="mt-10">
            <p className="section-label">[ Award ]</p>
            {awards.map((award) => (
              <div key={award.id} className="mt-3">
                <p className="text-[15px] text-white">{award.title}</p>
                <p className="mt-1 text-[13px] text-[var(--text-dim)]">{award.detail}</p>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <hr className="divider" />

      <section className="page-section" id="skills" aria-labelledby="skills-heading">
        <p className="section-label">[ Expertise ]</p>
        <h2 id="skills-heading" className="section-title">
          Skills
        </h2>
        <p className="section-desc">
          What I reach for when building authorization paths, control planes, and campus apps.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.name} className="sc">
              <p className="sc-title">{group.name}</p>
              <div>
                {group.items.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      <section className="page-section" id="projects" aria-labelledby="projects-heading">
        <p className="section-label">[ My Work ]</p>
        <h2 id="projects-heading" className="section-title">
          Projects
        </h2>
        <p className="section-desc">
          Control planes and grants for AI agents, plus product and systems work from campus.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {flagshipProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {supportingProjects.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {supportingProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : null}
      </section>

      <hr className="divider" />

      <section className="page-section" id="contact" aria-labelledby="contact-heading">
        <p className="section-label">[ Let's connect ]</p>
        <h2 id="contact-heading" className="section-title">
          Get in touch
        </h2>

        <div className="contact-card">
          <p className="relative mx-auto max-w-md text-[14px] text-[var(--text-dim)]">
            {profile.seeking} Whether you want to talk internships or systems, my inbox is open.
          </p>
          <a href={mailto} className="contact-email">
            {profile.email}
          </a>
          <div className="relative flex flex-wrap items-center justify-center gap-3">
            <ExternalLink href={profile.github} className="social-link">
              GitHub
            </ExternalLink>
            <ExternalLink href={profile.linkedin} className="social-link">
              LinkedIn
            </ExternalLink>
            <a href={assetUrl("resume.pdf")} className="social-link" download>
              Resume ↓
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
