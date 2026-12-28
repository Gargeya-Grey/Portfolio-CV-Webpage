"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Dimmer from "@/components/Dimmer";
import Him from "@/components/Him";
import { MenuButton } from "@/components/Menu";
import { getLight, subscribeToLight } from "@/lib/light";
import { SITE } from "@/lib/site";

export type CastEntry = {
  id: string;
  name: string;
  role: string;
  years: string;
  line: string;
};

const BIO =
  "I build AI systems for learning, assessment and automation. I started in theatre, which is why I care so much about how a system speaks, listens and teaches.";

// The same line as the phone layout of the poster in globals.css.
const WIDE = "(min-width: 821px) and (min-aspect-ratio: 6/5)";

/** The first screen: name, portrait, roles, and one light that is a disc by day and a beam in the evening. */
export default function Poster({ cast }: { cast: readonly CastEntry[] }) {
  const stage = useRef<HTMLElement>(null);
  const beam = useRef<HTMLDivElement>(null);
  const pool = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const shownRef = useRef<number | null>(null);
  const aimRef = useRef<(jump: boolean) => void>(() => {});
  const [shown, setShown] = useState<number | null>(null);
  const [held, setHeld] = useState<number | null>(null);

  const lookAgain = useRef<() => void>(undefined);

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
      frame = last = 0;
      mouse = null;
      goal.x = goal.y = now.x = now.y = now.sway = now.speed = 0;
      paint();
    };
    lookAgain.current = aim;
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
    };
  }, []);

  // A role opened or closed under a mouse that has already stopped.
  useEffect(() => lookAgain.current?.(), [shown]);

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
      const active = shownRef.current;
      const row = active === null ? null : rows.current[active];
      const top = light.offsetTop;
      const centre = light.offsetLeft + light.offsetWidth / 2;
      let x = centre;
      let y = box.height / 2;
      goal.width = 1;
      goal.pool = 1;
      if (row && wide.matches) {
        const r = row.getBoundingClientRect();
        x = r.left + r.width * 0.42 - box.left;
        y = r.top + r.height / 2 - box.top;
        goal.width = 0.52;
        goal.pool = 0.5;
      }
      goal.angle = (Math.atan2(centre - x, y - top) * 180) / Math.PI;
      const middle = name.offsetTop + name.offsetHeight / 2;
      goal.x = centre - Math.tan((goal.angle * Math.PI) / 180) * (middle - top) - (name.getBoundingClientRect().left - box.left);
      cancelAnimationFrame(frame);
      if (jump || still.matches || getLight() >= 99) {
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
    if (shownRef.current === shown) return;
    shownRef.current = shown;
    aimRef.current(false);
  }, [shown]);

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
        <p className="say" key={shown ?? "bio"} data-moved={shown !== null}>
          <span className="say-line">{shown === null ? BIO : cast[shown].line}</span>
          <span className="say-bio">{BIO}</span>
        </p>
        <p className="at">Jaipur, India. Working&nbsp;remotely.</p>
      </div>

      <div
        className="cast"
        onPointerLeave={(event) => event.pointerType === "mouse" && setShown(held)}
        onBlur={(event) => event.currentTarget.contains(event.relatedTarget) || setShown(held)}
      >
        <h2>Roles and training, latest first</h2>
        <ul>
          {cast.map((entry, index) => (
            <li key={entry.id}>
              <button
                type="button"
                className="part"
                ref={(node) => {
                  rows.current[index] = node;
                }}
                aria-expanded={shown === index}
                aria-describedby={shown === index ? "part-line-" + entry.id : undefined}
                onPointerEnter={(event) => event.pointerType === "mouse" && setShown(index)}
                onFocus={(event) => event.currentTarget.matches(":focus-visible") && setShown(index)}
                onClick={(event) => press(index, (event.nativeEvent as PointerEvent).pointerType === "mouse")}
              >
                <b>{entry.name}</b>
                <span>{entry.years}</span>
                <i>{entry.role}</i>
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
