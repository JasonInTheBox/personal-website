"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon } from "@/components/Icons";
import { skillGroups } from "@/data/background";
import { projects } from "@/data/projects";

function findMatchingProjects(tool: string) {
  const normalized = tool.toLowerCase();
  return projects.filter((project) =>
    project.technologies.some((tech) => {
      const t = tech.toLowerCase();
      return t === normalized || t.includes(normalized) || normalized.includes(t);
    })
  );
}

export function TechnicalToolkit() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const matchingProjects = selectedTool ? findMatchingProjects(selectedTool) : [];

  return (
    <section className="toolkit-strip page-shell" id="toolkit" aria-labelledby="toolkit-title">
      <div className="toolkit-header">
        <div>
          <p className="section-label">Toolkit</p>
          <h2 id="toolkit-title">Languages, frameworks &amp; infrastructure</h2>
        </div>
        <Link className="text-link" href="/background">
          Coursework &amp; full background <ArrowUpRightIcon />
        </Link>
      </div>

      <div className="toolkit-grid">
        {skillGroups.map((group) => (
          <article className="toolkit-card" key={group.title}>
            <div className="toolkit-card-head">
              <h3>{group.title}</h3>
              <span>{group.items.length}</span>
            </div>
            <ul className="toolkit-pills" aria-label={group.title}>
              {group.items.map((item) => {
                const isSelected = selectedTool === item;
                const hasProjects = findMatchingProjects(item).length > 0;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      className={`toolkit-pill ${isSelected ? "is-selected" : ""}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTool(isSelected ? null : item)}
                      title={
                        hasProjects
                          ? `See projects using ${item}`
                          : `${item} in toolkit`
                      }
                    >
                      {item}
                    </button>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>

      {selectedTool ? (
        <div className="toolkit-match-bar" role="status" aria-live="polite">
          <div className="toolkit-match-copy">
            <strong>{selectedTool}</strong>
            {matchingProjects.length > 0 ? (
              <span>
                Used in{" "}
                {matchingProjects.map((project, index) => (
                  <span key={project.slug}>
                    {index > 0 ? ", " : ""}
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </span>
                ))}
              </span>
            ) : (
              <span>Part of my core engineering &amp; coursework toolkit.</span>
            )}
          </div>
          <button
            type="button"
            className="toolkit-match-clear"
            onClick={() => setSelectedTool(null)}
          >
            Clear
          </button>
        </div>
      ) : null}
    </section>
  );
}
