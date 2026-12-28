"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";
import CueField from "@/components/CueField";
import Dimmer from "@/components/Dimmer";
import Him from "@/components/Him";
import { MenuButton } from "@/components/Menu";
import { clearDesk, getDesk, getQuietDesk, subscribeToDesk } from "@/lib/desk";
import { getLight, subscribeToLight } from "@/lib/light";
import { SITE } from "@/lib/site";

export type CastEntry = {
  id: string;
  name: string;
  role: string;
  years: string;
  line: string;
  proof?: string;
  /** Not listed: it comes on only when a cue calls it. */
  listed: boolean;
};

/** What he does, in the size of a headline, and then the proof. */
const BIO = (
  <>
    <strong>I turn AI into tools people use.</strong>
    A 3,000-student institute is testing Edudojo, my AI coach. I helped a FinTech team go from idea to production about 20× faster, and my automation tools saved another 5+ hours a day at its busiest time of the month.
  </>
);

/** The rows that answer a cue come first, also those that are not on the poster otherwise. The number of rows stays. */
function castFor(everyone: readonly CastEntry[], lit: readonly string[]) {
  const usual = everyone.filter((entry) => entry.listed);
  if (!lit.length) return usual;
  const first = lit.flatMap((id) => everyone.find((entry) => entry.id === id) ?? []);
  return [...first, ...usual.filter((entry) => !lit.includes(entry.id))].slice(0, usual.length);
}

// The same line as the phone layout of the poster in globals.css.
const WIDE = "(min-width: 821px) and (min-aspect-ratio: 6/5)";

/** Long enough to follow his eyes to the row, short enough that he is not staring at it. */
const GLANCE_MS = 1_900;

/** One soft blink: the lid falls faster than it rises, as a real one does. */
const BLINK_MS = 400;
const BLINK = [
  { transform: "translateY(-40px)", easing: "cubic-bezier(0.45, 0, 0.55, 1)" },
  { transform: "translateY(0)", offset: 0.34 },
  { transform: "translateY(0)", offset: 0.42, easing: "cubic-bezier(0.3, 0, 0.3, 1)" },
  { transform: "translateY(-40px)" },
];
/** People blink every 2 to 7 seconds, never on a beat, and now and then twice, but not three times. */
const TWICE_MS = 550;
const blinkGap = (last: number) => (last !== TWICE_MS && Math.random() < 0.12 ? TWICE_MS : 2_200 + Math.random() * 4_300);
/** After a blink, a long look to the side does not bring the next one before this. */
const BLINK_REST_MS = 1_600;

/** The first screen: name, portrait, roles, and one light that is a disc by day and a beam in the evening. */
export default function Poster({ cast: everyone }: { cast: readonly CastEntry[] }) {
  const stage = useRef<HTMLElement>(null);
  const beam = useRef<HTMLDivElement>(null);
  const pool = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const openRef = useRef<number | null>(null);
  const aimRef = useRef<(jump: boolean) => void>(() => {});
  const list = useRef<HTMLUListElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const places = useRef(new Map<string, number>());
  const [shown, setShown] = useState<number | null>(null);
  const [held, setHeld] = useState<number | null>(null);

  const { cue, words } = useSyncExternalStore(subscribeToDesk, getDesk, getQuietDesk);
  const cast = castFor(everyone, cue?.lit ?? []);
  // The beam's place when no role is open: the first row that answers the cue, else him.
  const lead = cue?.lit.length ? 0 : null;
  const open = shown ?? lead;
  const [answered, setAnswered] = useState(cue);
  if (answered !== cue) {
    setAnswered(cue);
    setShown(null);
    setHeld(null);
  }

  const lookAgain = useRef<(at?: Element | null) => void>(undefined);
  const lookBack = useRef<() => void>(undefined);

  // The portrait looks at the role that is open, else at the mouse or the control in focus. The cords swing after it.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const now = { x: 0, y: 0, sway: 0, speed: 0 };
    const goal = { x: 0, y: 0 };
    let mouse: { x: number; y: number } | null = null;
    let aimed = true;
    let frame = 0;
    let last = 0;
    let blinked = 0;
    let gap = 0;
    let nextBlink: ReturnType<typeof setTimeout>;
    const blink = () => {
      clearTimeout(nextBlink);
      gap = blinkGap(gap);
      nextBlink = setTimeout(blink, gap);
      if (still.matches || document.hidden || !el.offsetWidth) return; // offsetWidth is 0 while another view is open
      blinked = performance.now();
      for (const lid of el.querySelectorAll(".lid")) lid.animate(BLINK, BLINK_MS);
    };
    const paint = () => {
      el.style.setProperty("--look-x", now.x.toFixed(3));
      el.style.setProperty("--look-y", now.y.toFixed(3));
      el.style.setProperty("--sway", Math.tanh(now.sway).toFixed(3)); // never past 1, however fast the mouse is
    };
    const step = (time: number) => {
      const ticks = last ? Math.min(3, (time - last) / (1000 / 60)) : 1; // the same speed on every screen
      last = time;
      if (mouse && !aimed) {
        aimed = true;
        const open = el.querySelector('.part[aria-expanded="true"]');
        if (open) lookAtBox(open);
        else lookAt(mouse.x, mouse.y);
      }
      // People blink when their eyes travel far.
      if (Math.abs(goal.x - now.x) > 0.9 && performance.now() - blinked > BLINK_REST_MS) blink();
      const before = now.x;
      const near = 1 - 0.91 ** ticks;
      now.x += (goal.x - now.x) * near;
      now.y += (goal.y - now.y) * near;
      now.speed = (now.speed - now.sway * 0.05 * ticks - (now.x - before) * 0.5) * 0.94 ** ticks;
      now.sway += now.speed * ticks;
      paint();
      const left = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) + Math.abs(now.sway) + Math.abs(now.speed);
      frame = left > 0.004 ? requestAnimationFrame(step) : 0;
      if (!frame) last = 0;
    };
    const lookAt = (x: number, y: number) => {
      const box = el.getBoundingClientRect();
      if (!box.width) return; // another view is open
      goal.x = Math.max(-1, Math.min(1, (x - (box.left + box.width / 2)) / (box.width * 0.36)));
      goal.y = Math.max(-1, Math.min(1, (y - (box.top + box.height * 0.28)) / (box.height * 0.6)));
    };
    const lookAtBox = (target: Element) => {
      const box = target.getBoundingClientRect();
      lookAt(box.left + box.width / 2, box.top + box.height / 2);
    };
    const aim = () => {
      if (!mouse || still.matches) return;
      aimed = false;
      frame ||= requestAnimationFrame(step);
    };
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse = { x: event.clientX, y: event.clientY };
      aim();
    };
    const rest = () => {
      if (still.matches) return;
      mouse = null;
      goal.x = goal.y = 0;
      frame ||= requestAnimationFrame(step);
    };
    const glance = (event: FocusEvent) => {
      if (still.matches) return;
      mouse = null;
      lookAtBox(event.target as HTMLElement);
      frame ||= requestAnimationFrame(step);
    };
    const freeze = () => {
      if (!still.matches) return;
      cancelAnimationFrame(frame);
      for (const lid of el.querySelectorAll(".lid")) lid.getAnimations().forEach((run) => run.cancel());
      frame = last = 0;
      mouse = null;
      goal.x = goal.y = now.x = now.y = now.sway = now.speed = 0;
      paint();
    };
    lookAgain.current = (at) => {
      if (!at) return aim();
      if (still.matches) return;
      aimed = true;
      lookAtBox(at);
      frame ||= requestAnimationFrame(step);
    };
    lookBack.current = rest;
    nextBlink = setTimeout(blink, 1_800);
    window.addEventListener("pointermove", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    document.addEventListener("focusin", glance);
    still.addEventListener("change", freeze);
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", rest);
      document.removeEventListener("focusin", glance);
      still.removeEventListener("change", freeze);
      cancelAnimationFrame(frame);
      clearTimeout(nextBlink);
    };
  }, []);

  // A role opened or closed under a mouse that has already stopped.
  useEffect(() => lookAgain.current?.(), [shown]);

  // A cue: he looks at the row that answers it, and the rows travel to their new places.
  useLayoutEffect(() => {
    const items = [...(list.current?.children ?? [])] as HTMLElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const old = places.current;
    places.current = new Map(items.map((item) => [item.dataset.id ?? "", item.offsetTop]));
    if (!old.size || still) return;
    for (const item of items) {
      const from = old.get(item.dataset.id ?? "");
      const by = (from ?? item.offsetTop) - item.offsetTop;
      if (from !== undefined && !by) continue;
      item.animate(
        from === undefined ? [{ opacity: 0 }, { opacity: 1 }] : [{ translate: `0 ${by}px` }, { translate: "0 0" }],
        { duration: 500, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    }
  }, [cue]);
  useEffect(() => {
    if (!cue) return;
    // He shows where to look, then looks back at the visitor. On a phone the answer is right under him and the rows are not.
    const beside = window.matchMedia(WIDE).matches;
    lookAgain.current?.(beside ? (cue.lit.length ? rows.current[0] : title.current) : answer.current);
    const back = setTimeout(() => lookBack.current?.(), GLANCE_MS);
    // The whole answer stands above the band, on a phone with the rows it speaks of, and with as much of him as there is room for.
    const last = beside || !cue.lit.length ? answer.current : rows.current[cue.lit.length - 1];
    const under = (last?.getBoundingClientRect().bottom ?? 0) + 12;
    const band = document.querySelector(".band")?.getBoundingClientRect().height ?? 0;
    window.scrollTo({ top: Math.max(0, window.scrollY + under + band - window.innerHeight) });
    return () => clearTimeout(back);
  }, [cue]);

  // The beam swings to the line that is being read. Observers stay mounted for the lifetime of the poster,
  // and each CSS variable is written directly to its leaf element so hover frames never recalc the whole tree.
  useEffect(() => {
    const el = stage.current;
    const light = beam.current;
    const poolEl = pool.current;
    const name = title.current;
    const shadeEl = el?.querySelector<HTMLElement>(".him-shade");
    if (!el || !light || !poolEl || !name) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia(WIDE);
    const now = { angle: 0, width: 1, x: 0, pool: 1 };
    const goal = { ...now };
    let frame = 0;

    const paint = () => {
      light.style.setProperty("--angle", `${now.angle}deg`);
      light.style.setProperty("--beam-width", String(now.width));
      name.style.setProperty("--light-x", `${now.x}px`);
      poolEl.style.setProperty("--pool", String(now.pool));
      shadeEl?.style.setProperty("--photo-light", String(getLight() < 50 ? 0.42 + now.pool * 0.58 : 1));
    };
    const step = () => {
      let left = 0;
      for (const key of ["angle", "width", "x", "pool"] as const) {
        const gap = goal[key] - now[key];
        now[key] += gap * 0.13;
        left = Math.max(left, Math.abs(gap));
      }
      paint();
      frame = left > 0.01 ? requestAnimationFrame(step) : 0;
    };
    const aim = (jump: boolean) => {
      const box = el.getBoundingClientRect();
      if (!box.width) return; // another view is open
      const open = openRef.current;
      const row = open === null ? null : rows.current[open];
      const top = light.offsetTop;
      const centre = light.offsetLeft + light.offsetWidth / 2;
      let x = centre;
      let y = box.height / 2;
      goal.width = 1;
      goal.pool = 1;
      if (row && wide.matches) {
        // Where the row will stand, not where it is on its way.
        x = row.offsetWidth * 0.42;
        y = row.offsetHeight / 2;
        for (let part: HTMLElement | null = row; part && part !== el; part = part.offsetParent as HTMLElement | null) {
          x += part.offsetLeft;
          y += part.offsetTop;
        }
        goal.width = 0.52;
        goal.pool = 0.5;
      }
      goal.angle = (Math.atan2(centre - x, y - top) * 180) / Math.PI;
      const middle = name.offsetTop + name.offsetHeight / 2;
      goal.x = centre - Math.tan((goal.angle * Math.PI) / 180) * (middle - top) - (name.getBoundingClientRect().left - box.left);
      cancelAnimationFrame(frame);
      // By day the beam cannot be seen, so it need not travel, except when a cue is about to take the lights down.
      const unseen = getLight() >= 99 && !el.querySelector('.cast[data-cue="true"]');
      if (jump || still.matches || unseen) {
        Object.assign(now, goal);
        paint();
      } else frame = requestAnimationFrame(step);
    };

    aimRef.current = aim;
    aim(true);

    const size = new ResizeObserver(() => aim(true));
    size.observe(el);
    const stop = subscribeToLight(paint);
    return () => {
      size.disconnect();
      stop();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (openRef.current === open) return;
    openRef.current = open;
    aimRef.current(false);
  }, [open]);

  useEffect(() => {
    if (shown === null) return;
    const release = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setHeld(null);
      setShown(null);
    };
    window.addEventListener("keydown", release);
    return () => window.removeEventListener("keydown", release);
  }, [shown]);

  function press(index: number, mouse: boolean) {
    // A mouse has opened the line before it presses; a finger or a key opens and closes it.
    const next = (mouse ? held : shown) === index ? null : index;
    setHeld(next);
    // On a wide screen the mouse is still on the line, so it stays open.
    setShown(mouse && window.matchMedia(WIDE).matches ? index : next);
  }

  return (
    <section id="bio" className="poster" ref={stage} aria-label="Introduction">
      <div className="disc" aria-hidden="true" />
      <div className="beam" ref={beam} aria-hidden="true" />
      <div className="pool" ref={pool} aria-hidden="true" />

      <div className="bar">
        <Dimmer />
        <nav aria-label="Profiles">
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="write" href={"mailto:" + SITE.email}>Write to me</a>
          <MenuButton />
        </nav>
      </div>

      <h1 ref={title} data-heading data-vt="name">
        <span>Gargeya</span> <span>Sharma</span>
      </h1>
      <Him />

      <div className="line">
        <p className="say" key={shown === null ? "bio" : cast[shown].id} data-moved={shown !== null} data-cue={!!cue}>
          <span className="say-line">{shown === null ? BIO : cast[shown].line}</span>
          <span className="say-bio">{BIO}</span>
        </p>
        <div className="answer" ref={answer} role="status" data-open={!!cue && shown === null}>
          {cue && (
            <div key={words + cue.id}>
              <p className="asked">“{words}”</p>
              <p className="says">{cue.says}</p>
              <p className="onward">
                <a href={cue.next.href} download={cue.next.href.endsWith(".pdf") || undefined}>{cue.next.label}</a>
                {cue.id === "hire" && <a href={"mailto:" + SITE.email}>Write to me</a>}
                <button type="button" onClick={clearDesk}>Clear the lights</button>
              </p>
            </div>
          )}
        </div>
        <p className="at"><b>Open to consulting.</b> Jaipur,&nbsp;India, working&nbsp;remotely.</p>
        <CueField place="stage" />
      </div>

      <div
        className="cast"
        data-cue={lead !== null}
        onPointerLeave={(event) => event.pointerType === "mouse" && setShown(held)}
        onBlur={(event) => event.currentTarget.contains(event.relatedTarget) || setShown(held)}
      >
        <h2>{lead === null ? "Roles and training, latest first" : "Start with these"}</h2>
        <ul ref={list}>
          {cast.map((entry, index) => (
            <li key={entry.id} data-id={entry.id} data-lit={cue?.lit.includes(entry.id) || undefined}>
              <button
                type="button"
                className="part"
                ref={(node) => {
                  rows.current[index] = node;
                }}
                aria-expanded={shown === index}
                aria-describedby={shown === index ? "part-line-" + entry.id : undefined}
                // Not "enter": a row that slides under a resting mouse must not hide the answer.
                onPointerMove={(event) => event.pointerType === "mouse" && setShown(index)}
                onFocus={(event) => event.currentTarget.matches(":focus-visible") && setShown(index)}
                onClick={(event) => press(index, (event.nativeEvent as PointerEvent).pointerType === "mouse")}
              >
                <b>{entry.name}</b>
                <span>{entry.years}</span>
                <i>{entry.role}</i>
                {cue?.lit.includes(entry.id) && entry.proof && <em>{entry.proof}</em>}
              </button>
              <p id={"part-line-" + entry.id} className="part-line">{entry.line}</p>
            </li>
          ))}
        </ul>
        <a className="more" href="#five-minutes">
          Read all of it <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
