"use client";

import { Fragment, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectType } from "@/lib/data";
import { SITE } from "@/lib/site";

const filters = [
  { value: "all", label: "All work" },
  { value: "repo", label: "Code & tools" },
  { value: "academic", label: "Research" },
  { value: "writing", label: "Writing" },
] as const;

const projectLabels: Record<ProjectType, string> = {
  repo: "Open source",
  academic: "Research",
  writing: "Technical writing",
};

// The voice tools first, then published work; every entry stays available in each filter.
const ordered = [
  ...projects.slice(0, 2),
  ...projects.slice(2).filter((project) => project.publication),
  ...projects.slice(2).filter((project) => !project.publication),
];

export default function Lab() {
  const [filter, setFilter] = useState<"all" | ProjectType>("all");
  const matches = (project: Project) => filter === "all" || project.type === filter;
  const visibleCount = projects.filter(matches).length;

  return (
    <section id="lab" aria-labelledby="projects-heading">
      <div className="lab-head">
        <h2 id="projects-heading" className="section-title">Projects, research and writing</h2>
        <div className="project-filters no-print" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
        <p className="project-count no-print" role="status">
          {visibleCount} {visibleCount === 1 ? "entry" : "entries"}
        </p>
      </div>

      {ordered.map((project) => {
        const paper = project.publication;
        return (
          <article key={project.href + project.title} className="row project-row" data-filter-hidden={!matches(project)}>
            <div className="what">
              <h3>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.title} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </h3>
              <p className="as">{paper ? `${paper.kind}, ${paper.year}` : projectLabels[project.type]}</p>
            </div>
            <div className="tell">
              <p>{project.description}</p>
              {project.contribution && <p><strong>My contribution.</strong> {project.contribution}</p>}
              {paper && (
                <p className="cited">
                  {paper.authors.map((author, index, authors) => (
                    <Fragment key={author}>
                      {index > 0 && (index === authors.length - 1 ? " & " : ", ")}
                      {author === SITE.name ? <strong>{author}</strong> : author}
                    </Fragment>
                  ))}
                  . <cite>{paper.venue}</cite>. {paper.details}
                </p>
              )}
            </div>
            <ul className="tags" aria-label="Topics">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </article>
        );
      })}

      <p className="next no-print">
        <a href={SITE.website + "/playground"} target="_blank" rel="noopener noreferrer">
          More of what I’m making: visit my <span className="n">Playground <ArrowUpRight size={16} aria-hidden="true" /></span>
        </a>
      </p>
    </section>
  );
}
