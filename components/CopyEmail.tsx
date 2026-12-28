"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE } from "@/lib/site";

/** The address in full, for those who write from another program, and a button that copies it. */
export default function CopyEmail() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (resetTimer.current) clearTimeout(resetTimer.current); }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState("idle"), 4000);
  }

  return (
    <div>
      <div className="contact-email">
        <a href={"mailto:" + SITE.email}>{SITE.email}</a>
        <button type="button" className="copy-button" onClick={copyEmail} aria-label="Copy email address">
          {copyState === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        </button>
      </div>
      <p role="status" className="copy-status">
        {copyState === "copied"
          ? "Email copied to clipboard."
          : copyState === "failed"
            ? "Couldn’t copy. Select the email address or open it to get in touch."
            : ""}
      </p>
    </div>
  );
}
