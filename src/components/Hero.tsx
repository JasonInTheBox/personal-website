import Link from "next/link";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

const coreStack = ["TypeScript", "React", "Next.js", "Node.js", "Python", "FastAPI", "PostgreSQL", "Docker"];

const snapshotItems = [
  {
    label: "Recent Experience",
    value: "Software Engineer · Planet Labs Capstone",
    detail: "Semantic search (<1 s) & 18-tool MCP chatbot across 35,000+ stories",
  },
  {
    label: "Education",
    value: "UIUC MCS ('28) · UCSB B.S. CS ('26)",
    detail: "Online part-time Master's while seeking full-time SWE roles",
  },
  {
    label: "Role Focus",
    value: "Full-Stack · Frontend · Backend · Applied AI",
    detail: "Product-minded engineering & eager to grow in project management",
  },
  {
    label: "Active Builds",
    value: "LeagueComp · DireConnect · Mushroom Zi",
    detail: "Private beta desktop app, local business pilot, bilingual AI reader",
  },
];

export function Hero() {
  return (
    <section className="hero page-shell" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-main">
          <h1 id="hero-title">
            <span className="hero-name">Junjie Liu</span> builds full&#8209;stack, desktop,
            and AI&#8209;enabled software.
          </h1>
          <p className="hero-lede">
            UC Santa Barbara Computer Science graduate and part-time UIUC MCS student.
            I enjoy taking products from interface to API, data model, and deployment—across
            full-stack web, desktop, mobile, and applied AI systems.
          </p>
          <p className="hero-status">
            <span aria-hidden="true" />
            Open to full-time SWE roles · Santa Barbara, CA, open to relocation
          </p>
          <div className="hero-cta" aria-label="Portfolio links">
            <Link className="button-primary" href="/resume">
              View résumé <ArrowUpRightIcon />
            </Link>
            <a className="text-link" href={`mailto:${siteConfig.email}`}>
              <MailIcon /> Email
            </a>
            <a className="text-link" href={siteConfig.github} target="_blank" rel="noreferrer">
              <GitHubIcon /> GitHub
            </a>
            <a className="text-link" href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
          <div className="hero-stack">
            <span className="hero-stack-label">Core stack</span>
            <p className="hero-stack-items">{coreStack.join(" · ")}</p>
            <a className="hero-stack-more" href="#toolkit">
              &amp; more <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <aside className="hero-snapshot" aria-label="Engineering at a glance">
          <div className="hero-snapshot-header">
            <span className="hero-snapshot-kicker">At a glance</span>
            <span className="status-badge">New Grad · 2026</span>
          </div>
          <dl className="hero-snapshot-list">
            {snapshotItems.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  <strong>{item.value}</strong>
                  <span>{item.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="hero-snapshot-footer">
            <Link className="text-link" href="/background">
              Coursework &amp; background <ArrowUpRightIcon />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
