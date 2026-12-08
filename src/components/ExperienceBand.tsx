import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { education, experience } from "@/data/background";

export function ExperienceBand() {
  return (
    <section className="experience-band page-shell" aria-labelledby="experience-band-title">
      <div className="experience-band-header">
        <div>
          <p className="section-label">Education &amp; Experience</p>
          <h2 id="experience-band-title">Engineering background</h2>
        </div>
        <Link className="text-link" href="/resume">
          Full résumé <ArrowRightIcon />
        </Link>
      </div>

      <div className="experience-band-grid">
        <aside className="experience-band-edu" aria-label="Education">
          {education.map((school) => (
            <div className="education-card" key={school.institution}>
              <span className="education-status">{school.status}</span>
              <h3>{school.institution}</h3>
              <p>{school.degree}</p>
            </div>
          ))}
        </aside>

        <div className="experience-band-work">
          {experience.map((job) => (
            <article className="experience-card" key={`${job.role}-${job.organization}`}>
              <div>
                <div className="experience-card-top">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="experience-org">{job.organization}</p>
                  </div>
                  <span className="experience-dates">{job.dates}</span>
                </div>
                <ul className="experience-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="experience-card-footer">
                <ul className="tool-pills" aria-label="Technologies used">
                  {job.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <Link className="project-link experience-case-link" href="/projects/planet-story-explorer">
                  Architecture &amp; case study <ArrowRightIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
