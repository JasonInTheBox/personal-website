import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | Junjie Liu",
  description:
    "Contact Junjie Liu about full-time Full-Stack or Applied AI software engineering roles, projects, or technical work.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="contact-page">
      <header className="page-shell contact-page-hero">
        <h1>Get in touch</h1>
        <p>
          I’m seeking full-time Full-Stack and Applied AI software engineering roles.
          Based in Santa Barbara, CA and open to relocation. Authorized to work in the
          U.S., no sponsorship needed. Happy to chat about a role, walk through a system
          architecture, or discuss what your team is building.
        </p>
      </header>

      <section className="page-shell contact-channels" aria-labelledby="contact-options-title">
        <div className="contact-page-heading">
          <h2 id="contact-options-title">Ways to reach me</h2>
          <div className="contact-quick-copy">
            <CopyEmailButton className="contact-button" label="Copy email address" />
          </div>
        </div>

        <div className="contact-channel-list">
          <a href={`mailto:${siteConfig.email}`}>
            <span className="contact-channel-icon"><MailIcon /></span>
            <span>
              <small>Email</small>
              <strong>{siteConfig.email}</strong>
            </span>
            <ArrowUpRightIcon />
          </a>

          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            <span className="contact-channel-icon"><GitHubIcon /></span>
            <span>
              <small>GitHub</small>
              <strong>github.com/JasonInTheBox</strong>
            </span>
            <ArrowUpRightIcon />
          </a>

          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            <span className="contact-channel-icon"><LinkedInIcon /></span>
            <span>
              <small>LinkedIn</small>
              <strong>Connect with me</strong>
            </span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </section>

      <section className="contact-page-footer">
        <div className="page-shell contact-page-footer-inner">
          <h2>More about my work</h2>
          <div>
            <Link className="text-link" href="/projects">
              Browse my projects <ArrowRightIcon />
            </Link>
            <Link className="text-link" href="/resume">
              Read my résumé <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
