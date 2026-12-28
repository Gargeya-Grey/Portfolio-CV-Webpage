"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";
import { SITE } from "@/lib/site";

const ID = "mobile-navigation";

export const SECTIONS = [
  { name: "Experience", href: "#ventures" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#lab" },
  { name: "Contact", href: "#contact" },
] as const;

/** Opens the one menu. The poster and the band each have a button. */
export function MenuButton() {
  return (
    <button
      type="button"
      className="icon-button menu-trigger"
      aria-label="Open navigation"
      aria-haspopup="dialog"
      aria-controls={ID}
      onClick={() => {
        const dialog = document.getElementById(ID);
        if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
      }}
    >
      <MenuIcon size={23} aria-hidden="true" />
    </button>
  );
}

export default function Menu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function keepFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id={ID}
      className="menu no-print"
      aria-label="Site navigation"
      onKeyDown={keepFocus}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="menu-inner">
        <div className="menu-top">
          <span>Gargeya Sharma</span>
          <button type="button" className="icon-button" aria-label="Close navigation" onClick={close}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Sections of the CV">
          <a href="#bio" onClick={close}>Poster</a>
          {SECTIONS.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>{item.name}</a>
          ))}
        </nav>
        <p className="menu-links">
          <a href={"mailto:" + SITE.email} onClick={close}>Write to me</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" onClick={close}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" onClick={close}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={SITE.website} target="_blank" rel="me noopener noreferrer" onClick={close}>sgargeya.com <ArrowUpRight size={15} aria-hidden="true" /></a>
        </p>
      </div>
    </dialog>
  );
}
