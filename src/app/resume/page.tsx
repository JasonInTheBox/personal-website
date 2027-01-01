import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { ResumeActions } from "@/components/ResumeActions";
import { education, experience, skillGroups } from "@/data/background";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Web Résumé | Junjie Liu",
  description:
    "Junjie Liu’s software engineering résumé: Full-Stack & Applied AI experience, UCSB CS & UIUC MCS education, technical toolkit, and selected projects.",
};

export default function ResumePage() {
  return (
    <main id="main-content" className="resume-page">
      <header className="page-shell resume-hero">
        <div className="resume-identity">
          <div>
            <p className="section-label">Résumé</p>
            <h1>{siteConfig.name}</h1>
            <p className="resume-role">{siteConfig.role}</p>
            <a className="text-link resume-email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </div>
        </div>
        <div className="resume-contact">
          <ResumeActions />
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            <span className="resume-btn-label"><GitHubIcon /> GitHub</span>
            <ArrowUpRightIcon />
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            <span className="resume-btn-label"><LinkedInIcon /> LinkedIn</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </header>

      <div className="page-shell resume-content">
        <section className="resume-section resume-summary" aria-labelledby="resume-summary-title">
          <p className="resume-section-label">Profile</p>
          <div>
            <h2 className="visually-hidden" id="resume-summary-title">Profile</h2>
            <p>
              UC Santa Barbara Computer Science graduate and part-time online UIUC MCS
              student focused on Full-Stack and Applied AI software engineering. Experienced
              shipping React/Next.js frontends, typed Node.js and FastAPI backends,
              PostgreSQL/pgvector semantic search, MCP tool servers, and Redis/BullMQ
              background workers. Since graduating in June 2026, has taken LeagueComp into
              private beta, started Mushroom Zi, and continued developing DireConnect. Based in
              Santa Barbara, CA, and open to relocation. Authorized to work in the U.S., no
              sponsorship needed.
            </p>
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-education-title">
          <p className="resume-section-label">Education</p>
          <div className="resume-entries">
            <h2 className="visually-hidden" id="resume-education-title">Education</h2>
            {education.map((school) => (
              <div className="resume-entry" key={school.institution}>
                <div>
                  <h3>{school.institution}</h3>
                  <p>{school.degree}</p>
                </div>
                <span>{school.status}</span>
              </div>
            ))}
            <div className="resume-coursework-link">
              <Link className="text-link" href="/background">
                View full UCSB coursework <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-experience-title">
          <p className="resume-section-label">Experience</p>
          <div className="resume-entries">
            <h2 className="visually-hidden" id="resume-experience-title">Experience</h2>
            {experience.map((job) => (
              <article className="resume-experience" key={job.role + job.organization}>
                <div className="resume-entry">
                  <div>
                    <h3>{job.role}</h3>
                    <p>{job.organization}</p>
                  </div>
                  <span>{job.dates}</span>
                </div>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <small>{job.technologies.join(" · ")}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-skills-title">
          <p className="resume-section-label">Technical skills</p>
          <div className="resume-skill-groups">
            <h2 className="visually-hidden" id="resume-skills-title">Technical skills</h2>
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-projects-title">
          <p className="resume-section-label">Selected projects</p>
          <div className="resume-projects">
            <h2 className="visually-hidden" id="resume-projects-title">Selected projects</h2>
            {projects.map((project) => (
              <article key={project.slug}>
                <div className="resume-project-heading">
                  <h3>
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <span>{project.dates} · {project.status}</span>
                </div>
                <p>{project.description}</p>
                <small>
                  {project.stackLabel ? `${project.stackLabel}: ` : ""}
                  {project.technologies.join(" · ")}
                </small>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
