"use client";

import type { ReactNode } from "react";
import { go, type View } from "@/lib/view";

export default function GoButton({ to, children }: { to: View; children: ReactNode }) {
  return (
    <button type="button" className="go" onClick={() => go(to)}>
      {children}
    </button>
  );
}
