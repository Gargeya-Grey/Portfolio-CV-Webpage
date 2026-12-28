import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Activity from "@/components/Activity";
import CueHead from "@/components/CueHead";
import Invite from "@/components/Invite";
import Lab from "@/components/Lab";
import PdfLink from "@/components/PdfLink";
import Shown from "@/components/Shown";
import { dates, skills, studies, work, type Entry, type YearMonth } from "@/lib/cv";
import { projects } from "@/lib/data";
import { SITE } from "@/lib/site";

const entries = [...work, ...studies];
const FIRST = Math.min(...entries.map((entry) => entry.start[0]));
// The page is built once. An entry without an end runs to the edge of the axis, so it is right on any day.
const COUNT = new Date().getFullYear() - FIRST + 1;
const at = ([year, month]: YearMonth, wholeMonth: boolean) =>
  ((year - FIRST + (month - (wholeMonth ? 0 : 1)) / 12) / COUNT) * 100;

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

/** The entry's text, with the word that travels between the views marked. */
function Text({ text, entry }: { text: string; entry: Entry }) {
  const word = entry.fly?.words.find((candidate) => text.includes(candidate));
  if (!entry.fly || !word) return text;
  const [before, after] = text.split(word);
  return <>{before}<b data-vt={entry.fly.id}>{word}</b>{after}</>;
}

function Row({ entry, index }: { entry: Entry; index: number }) {
  const from = at(entry.start, false);
  const to = entry.end ? at(entry.end, true) : 100;
  // Only a name that the ten seconds also has travels on its own; the rest moves with its row.
  const travels = entry.id === "edudojo" ? entry.id : undefined;
  const [head, ...rest] = entry.name.split(",");

  return (
    <article
      id={"experience-" + entry.id}
      className="row"
      data-vt={"row-" + entry.id}
      data-vt-class="row"
      style={{ "--late": `${(0.16 + index * 0.035).toFixed(3)}s` } as CSSProperties}
    >
      <div className="what">
        <h3>
          <span className={entry.fullName ? "short" : undefined}>
            <span data-vt={travels}>{head}</span>{rest.length > 0 && "," + rest.join(",")}
          </span>
          {entry.fullName && <span className="long">{entry.fullName}</span>}
        </h3>
        <p className="as">
          <span className={entry.fullRole ? "short" : undefined}>{entry.role}</span>
          {entry.fullRole && <span className="long">{entry.fullRole}</span>}
        </p>
        <p className="as long">{entry.place}</p>
      </div>
      <div className="tell">
        <p className="short"><Text text={entry.short} entry={entry} /></p>
        <div className="long">
          <p><Text text={entry.long.text} entry={entry} /></p>
          {entry.long.points && (
            <ul className="points">
              {entry.long.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
          {entry.long.tags.length > 0 && (
            <ul className="tags" aria-label={"Skills at " + entry.name}>
              {entry.long.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          )}
          {entry.link && (
            <p>
              <a href={entry.link.href} target="_blank" rel="noopener noreferrer">
                {entry.link.label ?? bare(entry.link.href)} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </p>
          )}
        </div>
      </div>
      <div className="time">
        <i className={entry.beside ? "work beside" : entry.kind} style={{ left: `${from}%`, width: `${to - from}%` }} aria-hidden="true" />
      </div>
      <p className="when">{dates(entry)}</p>
    </article>
  );
}

function Briefs({ title, published }: { title: string; published: boolean }) {
  return (
    <section className={published ? "briefs" : "briefs made"}>
      <h2>{title}</h2>
      <ul>
        {projects.filter((project) => project.brief && !!project.publication === published).map((project) => (
          <li key={project.href}>
            <a href={project.href} target="_blank" rel="noopener noreferrer">{project.brief?.title}</a>
            <p>{project.brief?.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One minute and five minutes: the same rows, with a short and a long text. */
export default function Cv() {
  return (
    <div className="cv">
      <CueHead />
      <header className="id">
        <span className="face" data-vt="face">
          <picture>
            <source
              type="image/avif"
              srcSet="/img/linocut-head-240.avif 240w, /img/linocut-head.avif 480w"
              sizes="(max-width: 820px) 76px, 140px"
            />
            <img
              src="/img/linocut-head.webp"
              srcSet="/img/linocut-head-240.webp 240w, /img/linocut-head.webp 480w"
              sizes="(max-width: 820px) 76px, 140px"
              alt="Linocut of Gargeya Sharma, smiling"
              width={480}
              height={640}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </span>
        <div>
          <h1 data-heading><span data-vt="name">{SITE.name}</span></h1>
          <p className="short">
            <strong>I turn AI into <span data-vt="tools" className="whole">tools people use</span>.</strong>
            AI engineer and founder. Published in computer vision, trained to read people by theatre and a packed bar in the{" "}
            <span data-vt="bar" className="whole">heart of tourist London</span>. Open to consulting. Jaipur, India, working remotely.
          </p>
          <p className="long">
            <strong>I turn AI into <span data-vt="tools" className="whole">tools people use</span>.</strong>
            AI engineer and founder. I work on learning, assessment and automation, and I combine research with product engineering. I started in professional theatre before moving into AI, which is
            why I care so much about how a system speaks, listens and teaches. Jaipur, India, working remotely.
          </p>
        </div>
        <nav aria-label="Links">
          <a className="id-write" href={"mailto:" + SITE.email}>Write to me</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={SITE.website} target="_blank" rel="me noopener noreferrer">sgargeya.com</a>
          <PdfLink />
        </nav>
      </header>

      <div className="row axis" aria-hidden="true">
        <div className="key"><span><i className="work" />Work</span><span><i className="study" />Study</span></div>
        <div />
        <div className="time">
          {Array.from({ length: COUNT }, (_, i) => (
            <span key={i} style={{ left: `${(i / COUNT) * 100}%` }}>{FIRST + i}</span>
          ))}
        </div>
      </div>

      <section id="ventures" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="section-title">Experience</h2>
        {work.map((entry, index) => <Row key={entry.id} entry={entry} index={index} />)}
      </section>
      <section id="education" aria-labelledby="education-heading">
        <h2 id="education-heading" className="section-title">Education</h2>
        {studies.map((entry, index) => <Row key={entry.id} entry={entry} index={work.length + index} />)}
      </section>

      <Shown />

      <section className="long" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="section-title">Skills</h2>
        {skills.map((group) => (
          <div key={group.name} className="row skill-row">
            <h3>{group.name}</h3>
            <p>{group.items.join(", ")}</p>
          </div>
        ))}
      </section>

      <Briefs title="Made, and open source" published={false} />
      <Briefs title="Published" published />
      <Activity />
      <Lab />
      <Invite />
    </div>
  );
}
