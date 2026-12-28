"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, Eye } from "lucide-react";
import { call, getDesk, getQuietDesk, subscribeToDesk, warmDesk } from "@/lib/desk";

const INVITATION = "What brings you here?";

/** One line for the light desk: in the orange band on a wide screen, under his words on a phone. The answer appears in
 *  place of the introduction. */
export default function CueField({ place }: { place: "band" | "stage" }) {
  const note = useId();
  const { cue } = useSyncExternalStore(subscribeToDesk, getDesk, getQuietDesk);
  const [words, setWords] = useState("");
  const [told, setTold] = useState(false);
  const finger = useRef(false);

  /** A finger opens and closes the note: Safari on a phone does not blur a tapped button. A mouse has it open already. */
  function tap() {
    setTold(finger.current ? !told : true);
  }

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
          onFocus={warmDesk}
          onChange={(event) => setWords(event.target.value)}
        />
        <span
          className="cue-eye"
          data-open={told}
          onPointerEnter={(event) => event.pointerType === "mouse" && setTold(true)}
          onPointerDown={(event) => (finger.current = event.pointerType !== "mouse")}
          onPointerLeave={(event) => event.pointerType === "mouse" && setTold(false)}
          onKeyDown={(event) => event.key === "Escape" && setTold(false)}
          onBlur={() => setTold(false)}
        >
          <button type="button" aria-label="Who reads this line?" aria-describedby={note} onFocus={(event) => event.currentTarget.matches(":focus-visible") && setTold(true)} onClick={tap}>
            <Eye size={18} aria-hidden="true" />
          </button>
          <span id={note} role="tooltip">An outside AI picks my reply. I keep no copy.</span>
        </span>
        <button type="submit" aria-label="Send"><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </form>
  );
}
