"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import CueField from "@/components/CueField";
import Logo from "@/components/Logo";
import { MenuButton, SECTIONS } from "@/components/Menu";
import ThemeToggle from "@/components/ThemeToggle";
import { SITE } from "@/lib/site";
import { ensureView, followAddress, getView, go, subscribeToView, type View } from "@/lib/view";

const STOPS: readonly { view: View; label: string }[] = [
  { view: "ten", label: "10 seconds" },
  { view: "one", label: "1 minute" },
  { view: "five", label: "5 minutes" },
];
const LAST = STOPS.length - 1;

/** The knob and the end of the orange are one thing: 0 is the first time, 2 the last. */
function put(dial: HTMLInputElement, value: number) {
  dial.value = String(value);
  dial.closest<HTMLElement>(".band")?.style.setProperty("--fill", String(value));
}

/**
 * The orange band. On the poster it is the question with three buttons at the bottom of the first
 * screen. After a pick it moves to the top, and there the orange fills up with the reader's time:
 * it ends behind the time that is chosen, and its end is the knob of the dial.
 */
export default function Dial() {
  const view = useSyncExternalStore(subscribeToView, getView, () => "poster" as View);
  const stop = STOPS.findIndex((item) => item.view === view); // -1 on the poster
  const input = useRef<HTMLInputElement>(null);
  const glide = useRef(0);
  const dragging = useRef(false);
  const [section, setSection] = useState<string | null>(null);

  // Opened at a reading time: the orange is there at once, it does not run in.
  useLayoutEffect(() => {
    ensureView();
    const at = STOPS.findIndex((item) => item.view === getView());
    if (input.current && at > 0) put(input.current, at);
  }, []);
  useEffect(followAddress, []);

  const warmSecondaryImages = () => {
    document.querySelectorAll<HTMLImageElement>(".face img, .band .brand-mark").forEach((img) => {
      if (img.loading === "lazy") img.loading = "eager";
    });
  };

  // Eagerly promote hidden view images on direct deep links, or after load + idle on the poster
  // so they never compete with the first screen yet are ready before a reading time is picked.
  useEffect(() => {
    if (view !== "poster") {
      warmSecondaryImages();
      return;
    }
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    let idleId: number | null = null;
    let timerId: number | null = null;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(warmSecondaryImages, { timeout: 3000 });
      } else {
        timerId = window.setTimeout(warmSecondaryImages, 800);
      }
    };
    if (document.readyState === "complete") {
      schedule();
      return () => {
        if (idleId !== null) window.cancelIdleCallback(idleId);
        if (timerId !== null) window.clearTimeout(timerId);
      };
    }
    window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== null) window.cancelIdleCallback(idleId);
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [view]);

  // The knob follows the view, except under a finger; let go, it settles on the nearest stop.
  useEffect(() => {
    const dial = input.current;
    if (!dial || stop < 0) return;

    const settle = () => {
      cancelAnimationFrame(glide.current);
      const from = Number(dial.value);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const begin = performance.now();
      dial.step = "any";
      const step = (now: number) => {
        const k = still ? 1 : Math.min(1, Math.max(0, (now - begin) / 260));
        put(dial, from + (stop - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) glide.current = requestAnimationFrame(step);
        else dial.step = "1"; // whole steps, so assistive technology moves stop by stop
      };
      glide.current = requestAnimationFrame(step);
    };
    const letGo = () => {
      dragging.current = false;
      settle();
    };
    // Pressed and not moved: no change event follows. The browser ends its own drag after pointerup, so wait for that.
    let released = 0;
    const release = () => {
      dragging.current = false; // a change of view before the timer settles it too
      released = window.setTimeout(letGo);
    };
    if (!dragging.current) settle();
    dial.addEventListener("change", letGo);
    dial.addEventListener("pointerup", release);
    dial.addEventListener("pointercancel", letGo);
    return () => {
      dial.removeEventListener("change", letGo);
      dial.removeEventListener("pointerup", release);
      window.clearTimeout(released);
      dial.removeEventListener("pointercancel", letGo);
    };
  }, [stop]);

  // Which section of the five minutes is under the band.
  useEffect(() => {
    if (view !== "five") return;
    let frame = 0;
    const targets = SECTIONS.map(({ href }) => ({
      href,
      el: document.getElementById(href.slice(1)),
    }));
    const read = () => {
      frame = 0;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      let next: string | null = null;
      for (const { href, el } of targets) {
        const box = el?.getBoundingClientRect();
        if (box?.height && (box.top <= 220 || (atEnd && href === "#contact"))) next = href;
      }
      setSection(next);
    };
    const later = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    later();
    window.addEventListener("scroll", later, { passive: true });
    window.addEventListener("resize", later, { passive: true });
    return () => {
      window.removeEventListener("scroll", later);
      window.removeEventListener("resize", later);
      cancelAnimationFrame(frame);
    };
  }, [view]);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Back and Forward. A slider would take these keys as a turn, so the page does what the browser would.
    if ((event.altKey || event.metaKey) && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      if (event.key === "ArrowLeft") history.back();
      else history.forward();
      return;
    }
    const to = {
      ArrowRight: stop + 1, ArrowUp: stop + 1, PageUp: stop + 1,
      ArrowLeft: stop - 1, ArrowDown: stop - 1, PageDown: stop - 1,
      Home: 0, End: LAST,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    go(STOPS[Math.max(0, Math.min(LAST, to))].view);
  }

  return (
    <div className="band" data-vt="band" role="group" aria-label="Reading time">
      <CueField place="band" />
      <div className="band-top">
        <a className="home" href="#bio" aria-label="Back to the poster">
          <Logo variant="onLight" size={34} alt="" />
        </a>
        <label htmlFor="dial">How long have you got?</label>
      </div>
      <div className="track">
        <input
          ref={input}
          id="dial"
          type="range"
          min={0}
          max={LAST}
          step={1}
          defaultValue={0}
          aria-valuetext={STOPS[Math.max(0, stop)].label}
          onPointerDown={(event) => {
            if (event.button !== 0) return; // a context menu may keep the release for itself
            cancelAnimationFrame(glide.current);
            dragging.current = true;
            event.currentTarget.step = "any";
          }}
          onInput={(event) => {
            cancelAnimationFrame(glide.current);
            const value = Number(event.currentTarget.value);
            put(event.currentTarget, value);
            go(STOPS[Math.round(value)].view);
          }}
          onKeyDown={onKeyDown}
        />
        <div className="stops" onPointerEnter={warmSecondaryImages} onFocus={warmSecondaryImages}>
          {STOPS.map((item) => (
            <button key={item.view} type="button" aria-pressed={item.view === view} onClick={() => go(item.view)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="tools">
        <a className="to-poster" href="#bio">Home</a>
        <a className="to-write" href={"mailto:" + SITE.email}>Write to me</a>
        <ThemeToggle />
        <MenuButton />
      </div>
      <nav className="sections" aria-label="Sections">
        {SECTIONS.map((item) => (
          <a key={item.href} href={item.href} aria-current={section === item.href ? "location" : undefined}>
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  );
}
