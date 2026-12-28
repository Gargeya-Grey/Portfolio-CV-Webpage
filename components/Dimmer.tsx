"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { DAY, EVENING, fadeLight, followSystemLight, getLight, setLight, subscribeToLight } from "@/lib/light";

/** The poster's house lights: the same light as the switch, with every level in between. */
export default function Dimmer() {
  const level = useSyncExternalStore(subscribeToLight, getLight, () => DAY);
  useEffect(followSystemLight, []);

  return (
    <div className="dimmer" role="group" aria-label="House lights">
      <span className="dimmer-name" aria-hidden="true">House lights</span>
      <button type="button" aria-pressed={level <= 3} onClick={() => fadeLight(EVENING)}>Down</button>
      <Moon className="lamp" size={15} aria-hidden="true" />
      <input
        type="range"
        min={EVENING}
        max={DAY}
        value={Math.round(level)}
        aria-label="House lights"
        aria-valuetext={level <= 3 ? "Down" : level >= 97 ? "Up" : `${Math.round(level)} percent`}
        onChange={(event) => setLight(Number(event.target.value))}
      />
      <Sun className="lamp" size={16} aria-hidden="true" />
      <button type="button" aria-pressed={level >= 97} onClick={() => fadeLight(DAY)}>Up</button>
    </div>
  );
}
