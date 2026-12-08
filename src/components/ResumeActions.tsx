"use client";

import { ArrowUpRightIcon, PrinterIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function ResumeActions() {
  return (
    <>
      <a className="resume-download" href={siteConfig.resumePdf} download>
        <span>Download PDF</span>
        <span aria-hidden="true">↓</span>
      </a>
      <a href={siteConfig.resumePdf} target="_blank" rel="noreferrer">
        <span>Open PDF</span>
        <ArrowUpRightIcon />
      </a>
      <button className="resume-print" type="button" onClick={() => window.print()}>
        <span>Print web résumé</span>
        <PrinterIcon />
      </button>
    </>
  );
}
