import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

const coreStack = ["TypeScript", "React", "Next.js", "Node.js", "Python", "FastAPI", "PostgreSQL", "Docker"];

const snapshotItems = [
  {
    label: "Target Roles",
    value: "Full-Stack SWE · Applied AI Engineer",
    detail: "Web, desktop, and AI features, from the interface to the database",
  },
  {
    label: "Selected Proof",
    value: "AI search across 35,000+ satellite stories",
    detail: "Built with Planet Labs, alongside an email platform piloted by a local business and a desktop app in private beta",
  },
  {
    label: "Education",
    value: "UIUC MCS ('28) · UCSB B.S. CS ('26)",
    detail: "Pursuing a part-time online Master's while building and shipping my own projects",
  },
  {
    label: "Location & Status",
    value: "Santa Barbara, CA · Open to relocation",
    detail: "Authorized to work in the U.S., no sponsorship needed · Bilingual (English & Mandarin)",
  },
];

export function Hero() {
  return (
    <section className="hero page-shell" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-main">
          <h1 id="hero-title">
            <span className="hero-name">Junjie Liu</span> builds full&#8209;stack
            and applied&#160;AI software.
          </h1>
          <p className="hero-lede">
            UC Santa Barbara Computer Science graduate and part-time UIUC MCS student.
            Since graduating in June 2026, I’ve taken a real-time desktop app into private beta,
            started a bilingual AI learning platform, and kept developing an email platform
            piloted with a local business.
          </p>
          <p className="hero-status">
            <span aria-hidden="true" />
            Open to full-time Full-Stack &amp; Applied AI SWE roles
          </p>
          <div className="hero-cta" aria-label="Portfolio links">
            <Link className="button-primary" href="/resume">
              View résumé <ArrowRightIcon />
            </Link>
            <CopyEmailButton className="text-link copy-email-link" label="Copy email" />
            <a className="text-link" href={siteConfig.github} target="_blank" rel="noreferrer">
              <GitHubIcon /> GitHub <ArrowUpRightIcon />
            </a>
            <a className="text-link" href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon /> LinkedIn <ArrowUpRightIcon />
            </a>
          </div>
          <div className="hero-stack">
            <div className="hero-stack-row">
              <span className="hero-stack-label">Core stack</span>
              <p className="hero-stack-items">{coreStack.join(" · ")}</p>
            </div>
            <a className="hero-stack-more" href="#toolkit">
              Full toolkit <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <aside className="hero-snapshot" aria-label="Engineering at a glance">
          <div className="hero-snapshot-header">
            <span className="hero-snapshot-kicker">At a glance</span>
            <span className="status-badge">SWE · 2026</span>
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
              Coursework &amp; background <ArrowRightIcon />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
