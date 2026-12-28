"use client";

import { focusHeading } from "@/lib/view";

/** Goes to the heading of the view that is open, and leaves the address alone: the hash names the view. */
export default function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#main-content"
      onClick={(event) => {
        if (focusHeading()) event.preventDefault();
      }}
    >
      Skip to content
    </a>
  );
}
