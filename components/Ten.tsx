import type { ReactNode } from "react";
import GoButton from "@/components/GoButton";
import { SITE } from "@/lib/site";

const Word = ({ id, children }: { id?: string; children: ReactNode }) => <b data-vt={id}>{children}</b>;

/** Ten seconds: what he changed for whom, at reading size. The dark words travel into the one-minute table. */
export default function Ten() {
  return (
    <section className="ten" aria-label="Ten seconds">
      <h1 className="sr-only" data-heading>{SITE.name}, in ten seconds</h1>
      <p className="ten-text">
        I’m{" "}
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
              alt=""
              width={480}
              height={640}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </span>{" "}
        <span className="n"><Word id="name">{SITE.name}</Word>.</span> I&nbsp;turn AI into{" "}
        <Word id="tools">tools <span className="n">people use</span></Word>. A <Word><span className="n">3,000-student</span> institute</Word>{" "}
        is testing my learning{" "}
        <span className="n">
          coach{" "}
          <svg className="d" viewBox="0 0 74 64" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 5h34a15 15 0 0 1 15 15v16a15 15 0 0 1-15 15H38L23 62V51h-3A15 15 0 0 1 5 36V20A15 15 0 0 1 20 5Z" />
            <path d="M30 21.500c1-4 4-5.500 7.500-5.500 4 0 7.500 2.200 7.500 6 0 4.500-7.500 5-7.500 9.500" />
            <path d="M37.500 40.500v.01" />
          </svg>
        </span>{" "}
        <span className="n"><Word id="edudojo">Edudojo</Word>.</span>{" "}
        I&nbsp;sped up work with{" "}
        <span className="n">
          <Word id="banks">15+ top-tier <span className="n">global banks</span></Word>{" "}
          <svg className="d bars" viewBox="0 0 72 64" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" aria-hidden="true">
            <path pathLength="1" d="M8 58V34" />
            <path pathLength="1" d="M26 58V20" />
            <path pathLength="1" d="M44 58V30" />
            <path pathLength="1" d="M62 58V7" />
          </svg>
        </span>{" "}
        about <span className="n"><Word>20×</Word>.</span> I&nbsp;built AI for{" "}
        <span className="n">
          <Word id="drones"><span className="n">flapping-wing</span> drones</Word>{" "}
          <svg className="d" viewBox="12 0 84 64" fill="none" stroke="currentColor" strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M30 32h62" />
            <path d="M14 32a8 8 0 1 0 16 0a8 8 0 1 0-16 0Z" fill="currentColor" stroke="none" />
            <g className="wing up"><path d="M37 30C24 21 21 8 27 4c7-2 14 11 14 26M47 30c1-14 10-25 17-23 6 4-1 17-13 23" /></g>
            <g className="wing dn"><path d="M37 34C24 43 21 56 27 60c7 2 14-11 14-26M47 34c1 14 10 25 17 23 6-4-1-17-13-23" /></g>
          </svg>
        </span>{" "}
        at <Word>Imperial College London</Word>, ranked <span className="n">2nd in</span> the world. A packed bar in the{" "}
        <Word id="bar">heart of <span className="n">tourist London</span></Word> taught me to{" "}
        <Word>read people</Word>.
      </p>
      <p className="next">
        <GoButton to="one">Got a minute? Read on</GoButton>
        <a className="write" href={"mailto:" + SITE.email}>Write to me</a>
        <span>Open to consulting</span>
      </p>
    </section>
  );
}
