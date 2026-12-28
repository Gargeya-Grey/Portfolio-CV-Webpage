import type { ReactNode } from "react";
import GoButton from "@/components/GoButton";
import { SITE } from "@/lib/site";

const Word = ({ id, children }: { id?: string; children: ReactNode }) => <b data-vt={id}>{children}</b>;

/** Ten seconds: what he changed for whom, at reading size. The dark words travel into the one-minute table. */
export default function Ten() {
  return (
    <section className="ten" aria-label="Ten seconds">
      <h1 className="sr-only" data-heading>{SITE.name}, in ten seconds</h1>
      <div className="ten-text">
      <p>
        I’m{" "}
        <span className="face" data-vt="face">
          <picture>
            <source
              type="image/avif"
              srcSet="/img/linocut-head-240.avif?v=3 240w, /img/linocut-head.avif?v=3 480w"
              sizes="(max-width: 820px) 76px, 140px"
            />
            <img
              src="/img/linocut-head.webp?v=3"
              srcSet="/img/linocut-head-240.webp?v=3 240w, /img/linocut-head.webp?v=3 480w"
              sizes="(max-width: 820px) 76px, 140px"
              alt=""
              width={480}
              height={640}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </span>{" "}
        <span className="n"><Word id="name">{SITE.name}</Word><Word>.</Word></span>{" "}
        <span className="n">I architect <Word>AI</Word></span>{" "}
        <Word id="tools">systems <span className="n">that ship</span>.</Word>
      </p>
      <ul>
        <li>
          A <Word>3,000-student institute</Word> is testing my <Word>AI coach <span className="n" data-vt="edudojo">Edudojo</span>.</Word>
        </li>
        <li>
          I helped a FinTech team go from <Word>idea to production</Word> about <Word><span className="n">20× faster</span></Word>. My automation tools saved{" "}
          another <Word><span className="n">5+ hours a day</span></Word> at its busiest time of the month. Its data came from{" "}
          <Word id="banks">15+ <span className="n">top-tier</span> <span className="n">global banks</span>.</Word>
        </li>
        <li>
          At <Word><span className="n">Imperial College London</span></Word>, a university <span className="n">ranked 2nd</span> in the world, I built AI for{" "}
          <Word id="drones"><span className="n">flapping-wing</span> drones.</Word>
        </li>
        <li>
          Serving <Word>thousands</Word> as a <Word id="bar">VIP bartender</Word> in central London taught me to <Word><span className="n">read people.</span></Word>
        </li>
      </ul>
      </div>
      <p className="next">
        <GoButton to="one">Got a minute? Read on</GoButton>
        <a className="write" href={"mailto:" + SITE.email}>Write to me</a>
        <span className="open">Open to consulting</span>
      </p>
    </section>
  );
}
