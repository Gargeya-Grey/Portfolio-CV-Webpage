import { Fragment } from "react";
import { paperDates, skills, studies, summary, work, type Entry } from "@/lib/cv";
import { projects, type Project } from "@/lib/data";
import { SITE } from "@/lib/site";

const bare = (url: string) => url.replace(/^(https:\/\/(www\.)?|mailto:)/, "");

/** Text for paper: a word with a hyphen or a slash stays on one line, because PDF readers drop a hyphen at a line's end. */
const T = ({ children }: { children: string }) =>
  children.split(/(\S*\w[-/–]\S+)/).map((part, index) => (index % 2 ? <span key={index} className="n">{part}</span> : <Fragment key={index}>{part}</Fragment>));

const Link = ({ href }: { href: string }) => <a className="n" href={href}>{bare(href)}</a>;

function Post({ entry }: { entry: Entry }) {
  const name = entry.fullName ?? entry.name;
  const study = entry.kind === "study";
  const role = study ? (entry.fullRole ?? entry.role) : entry.role;
  return (
    <article>
      <h3>{study ? name : `${role}, ${name}`}</h3>
      <p className="where">{study && `${role} | `}{entry.place} | {paperDates(entry)}</p>
      <p><T>{entry.long.text}</T></p>
      {entry.long.points && <ul>{entry.long.points.map((point) => <li key={point}><T>{point}</T></li>)}</ul>}
      {entry.long.tags.length > 0 && <p>Skills: <T>{entry.long.tags.join(", ")}</T></p>}
      {entry.link && <p><Link href={entry.link.href} /></p>}
    </article>
  );
}

function Work({ project }: { project: Project }) {
  const paper = project.publication;
  return (
    <article>
      <h3><T>{project.title}</T></h3>
      <p>
        <T>{project.description}</T>
        {project.contribution && <> <T>{project.contribution}</T></>}
        {paper && <> {paper.authors.join(", ")}. {paper.venue}, {paper.year}. <T>{paper.details}</T>.</>}
      </p>
      {!paper && <p>Skills: <T>{project.tags.join(", ")}</T></p>}
      <p><Link href={project.href} /></p>
    </article>
  );
}

/**
 * What the printer and the PDF get: one column in reading order with the usual section names, so that
 * the software that reads a CV first keeps each date and result with its job. Never shown on a screen.
 */
export default function Paper() {
  // The two that say most about the work with language models first.
  const lead = ["Harness Arena", "TwinAatma"];
  const code = projects.filter((project) => project.type === "repo").sort((a, b) => Number(lead.includes(b.title)) - Number(lead.includes(a.title)));
  // The research code of the master's is linked under Education.
  const written = projects.filter((project) => project.publication || project.type === "writing");
  return (
    <div className="paper">
      <header>
        <p className="paper-name">{SITE.name}</p>
        <p className="paper-title">AI Engineer | Founder &amp; Chief Architect</p>
        <p>Jaipur, India (remote) | <Link href={"mailto:" + SITE.email} /> | <Link href={SITE.origin} /></p>
        <p><Link href={SITE.linkedin} /> | <Link href={SITE.github} /></p>
      </header>
      <section><h2>Summary</h2><p><T>{summary}</T></p></section>
      <section><h2>Experience</h2>{work.map((entry) => <Post key={entry.id} entry={entry} />)}</section>
      <section>
        <h2>Skills</h2>
        {skills.map((group) => <p key={group.name}><strong>{group.name}:</strong> <T>{group.items.join(", ")}</T></p>)}
      </section>
      <section><h2>Education</h2>{studies.map((entry) => <Post key={entry.id} entry={entry} />)}</section>
      <section><h2>Projects</h2>{code.map((project) => <Work key={project.href} project={project} />)}</section>
      <section><h2>Publications</h2>{written.map((project) => <Work key={project.href} project={project} />)}</section>
    </div>
  );
}
