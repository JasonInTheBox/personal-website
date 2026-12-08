import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <div className="footer-brand">
          <Link className="footer-name" href="/">
            Junjie Liu<span aria-hidden="true">.</span>
          </Link>
          <p>Full-Stack &amp; Applied AI Engineer · UCSB CS · UIUC MCS</p>
        </div>

        <div className="footer-links">
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/background">Coursework</Link>
          <Link href="/resume">Résumé</Link>
          <Link href="/contact">Contact</Link>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>

        <p className="footer-copyright">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
