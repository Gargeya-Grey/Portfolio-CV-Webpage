"use client";

import { useId, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { call, getDesk, getQuietDesk, subscribeToDesk, warmDesk } from "@/lib/desk";

const INVITATION = "What brings you here?";

/** One line for the light desk: in the orange band on a wide screen, under his words on a phone. The answer appears in
 *  place of the introduction. */
export default function CueField({ place }: { place: "band" | "stage" }) {
  const note = useId();
  const { cue } = useSyncExternalStore(subscribeToDesk, getDesk, getQuietDesk);
  const [words, setWords] = useState("");

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!words.trim()) return;
    // A finger's keyboard covers the stage.
    if (window.matchMedia("(pointer: coarse)").matches) (document.activeElement as HTMLElement | null)?.blur();
    void call(words);
    setWords("");
  }

  return (
    <form className={"cue-field in-" + place} onSubmit={send}>
      <div>
        <input
          type="text"
          value={words}
          maxLength={160}
          autoComplete="off"
          enterKeyHint="go"
          placeholder={cue ? "Try another line" : place === "band" ? INVITATION + " Try “I’m hiring”" : INVITATION}
          aria-label={INVITATION}
          aria-describedby={note}
          onFocus={warmDesk}
          onChange={(event) => setWords(event.target.value)}
        />
        <button type="submit" aria-label="Send"><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
      <p id={note}>An outside AI picks my reply. I keep no copy.</p>
    </form>
  );
}
