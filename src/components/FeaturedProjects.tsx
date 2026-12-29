import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { ProjectMedia } from "@/components/ProjectMedia";
import { projects } from "@/data/projects";

const featuredProjects = projects
  .filter((project) => project.slug !== "planet-story-explorer")
  .slice(0, 3);

export function FeaturedProjects() {
  return (
    <section className="featured page-shell" aria-labelledby="featured-title">
      <div className="featured-heading">
        <div>
          <p className="section-label">Selected builds</p>
          <h2 id="featured-title">Independent projects</h2>
        </div>
        <Link className="text-link" href="/projects">
          All {projects.length} projects <ArrowRightIcon />
        </Link>
      </div>

      <ol className="featured-list">
        {featuredProjects.map((project, index) => (
          <li key={project.slug}>
            <article className="featured-project">
              <Link
                href={`/projects/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className="featured-media-link"
              >
                <ProjectMedia
                  project={project}
                  sizes="(max-width: 820px) 100vw, 58vw"
                  priority={index === 0}
                />
              </Link>
              <div className="featured-copy">
                <p className="featured-meta">
                  <span>{project.dates}</span>
                  <span className="status-badge">{project.status}</span>
                </p>
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.description}</p>
                <ul className="featured-highlights" aria-label={`${project.title} highlights`}>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <p className="featured-tech">{project.technologies.slice(0, 6).join(" · ")}</p>
                <Link className="project-link" href={`/projects/${project.slug}`}>
                  Architecture &amp; case study <ArrowRightIcon />
                  <span className="visually-hidden">: {project.title}</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
