"use client";

import { useSyncExternalStore } from "react";
import { clearDesk, getDesk, getQuietDesk, subscribeToDesk } from "@/lib/desk";

/** The CV under a cue: the visitor's line on top, and the light on the rows that answer it. */
export default function CueHead() {
  const { cue, words } = useSyncExternalStore(subscribeToDesk, getDesk, getQuietDesk);
  if (!cue) return null;
  const light = cue.lit.map((id, index) => `#experience-${id}{--lit:1;color:var(--ink)}html[data-view="one"] #experience-${id}{order:${index - cue.lit.length}}`).join("");
  return (
    <>
      {light && <style>{`@media screen{${light}}`}</style>}
      <div className="cue-head short">
        <p className="cue-words">“{words}”</p>
        <p>{cue.says}</p>
        <button type="button" onClick={clearDesk}>Clear the lights</button>
      </div>
    </>
  );
}
