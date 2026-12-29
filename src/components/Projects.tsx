"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, PROJECT_DEFINITIONS } from "@/data/projects";
import { formatPeriod } from "@/lib/format";
import Reveal from "./Reveal";

const SPRING = { type: "spring", duration: 0.55, bounce: 0.12 } as const;

export default function Projects() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const visible = PROJECT_DEFINITIONS.filter(
    (project) => category === "All" || project.categories.includes(category),
  );
  const [selected, setSelected] = useState(PROJECT_DEFINITIONS[0].repoName);
  // A filter can hide the selected project; fall back to the first one shown.
  const current = visible.some((p) => p.repoName === selected)
    ? selected
    : visible[0]?.repoName;

  const listRef = useRef<HTMLUListElement>(null);
  const select = (name: string) => {
    setSelected(name);
    // In the accordion, closing a panel above can push the tapped row under the menu.
    requestAnimationFrame(() => {
      const row = listRef.current?.querySelector('[aria-expanded="true"]');
      if (row && row.getBoundingClientRect().top < 80) row.scrollIntoView();
    });
  };

  return (
    <section className="section wrap" id="projects">
      <Reveal as="h2" className="heading">
        Projects, <em>all open on GitHub</em>
      </Reveal>
      <div
        className="filters"
        role="group"
        aria-label="Filter projects by topic"
      >
        {CATEGORIES.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === category}
            onClick={() => setCategory(name)}
          >
            {name}
            {name === category && (
              <motion.i
                className="filter-line"
                layoutId="filter"
                transition={SPRING}
              />
            )}
          </button>
        ))}
      </div>
      <Reveal className="window">
        <div className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>github.com/taingph</span>
        </div>
        <ul
          key={category}
          ref={listRef}
          className="projects"
          style={{
            gridTemplateRows: `repeat(${visible.length}, auto) 1fr`,
          }}
        >
          {visible.map((project) => {
            const isOpen = project.repoName === current;
            const panelId = `project-${project.repoName}`;
            return (
              <li key={project.repoName}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => select(project.repoName)}
                >
                  {isOpen && (
                    <motion.i
                      className="project-marker"
                      layoutId={`project-marker-${category}`}
                      transition={SPRING}
                    />
                  )}
                  <b>{project.displayName}</b>
                  <small>{formatPeriod(project.period)}</small>
                </button>
                <article
                  id={panelId}
                  hidden={!isOpen}
                  style={{ gridRow: `1 / span ${visible.length + 1}` }}
                >
                  <h3>{project.displayName}</h3>
                  <p className="project-lead">{project.description}</p>
                  <ul className="bullets">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <ul className="stack" aria-label="Built with">
                    {project.techStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a
                      href={project.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View code <ArrowUpRight size={16} aria-hidden />
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open demo <ArrowUpRight size={16} aria-hidden />
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
