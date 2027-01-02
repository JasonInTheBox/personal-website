import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function ContactCTA() {
  return (
    <section className="contact-cta" id="contact" aria-labelledby="contact-title">
      <div className="page-shell contact-cta-inner">
        <h2 id="contact-title">Hiring for Full&#8209;Stack or Applied AI?</h2>
        <p>
          I’m seeking full-time software engineering roles and would be glad to walk
          through a project architecture, discuss an opening, or learn what your team is building.
        </p>
        <div className="contact-actions">
          <a className="button-primary" href={`mailto:${siteConfig.email}`}>
            <MailIcon /> Email me <ArrowUpRightIcon />
          </a>
          <CopyEmailButton className="contact-button" label="Copy email" />
          <a className="contact-button" href={siteConfig.github} target="_blank" rel="noreferrer">
            <GitHubIcon /> GitHub <ArrowUpRightIcon />
          </a>
          <a className="contact-button" href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon /> LinkedIn <ArrowUpRightIcon />
          </a>
          <Link className="contact-button contact-page-link" href="/contact">
            Contact page <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
