"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { DAY, getLight, subscribeToLight, switchLight } from "@/lib/light";

/** Light/dark switch with a round wipe from the press. The poster's dimmer moves the same light. */
export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeToLight, getLight, () => DAY) < 50;

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const byPointer = event.detail !== 0 && (event.clientX !== 0 || event.clientY !== 0);
    switchLight(
      byPointer ? event.clientX : box.left + box.width / 2,
      byPointer ? event.clientY : box.top + box.height / 2,
    );
  }

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <Moon className="theme-icon-moon" size={20} aria-hidden="true" />
      <Sun className="theme-icon-sun" size={20} aria-hidden="true" />
    </button>
  );
}
