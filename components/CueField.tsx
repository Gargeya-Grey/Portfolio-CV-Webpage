"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { call, getDesk, getQuietDesk, subscribeToDesk, warmDesk } from "@/lib/desk";

const INVITATION = "Tell the lights why you’re here";

/** One line for the light desk, in the orange band of the poster. The answer appears in place of the introduction. */
export default function CueField() {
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
    <form className="cue-field" onSubmit={send}>
      <div>
        <input
          type="text"
          value={words}
          maxLength={160}
          autoComplete="off"
          enterKeyHint="go"
          placeholder={cue ? "Try another line" : INVITATION}
          aria-label={INVITATION}
          aria-describedby="cue-note"
          onFocus={warmDesk}
          onChange={(event) => setWords(event.target.value)}
        />
        <button type="submit" aria-label="Send it to the lights"><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
      <p id="cue-note">An outside service picks the cue. I keep no copy.</p>
    </form>
  );
}
