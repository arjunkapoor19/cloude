"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function MainNav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <nav ref={nav} aria-label="Main" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button ref={toggle} className="menu-toggle" aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-controls="main-links" onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M3 9h18M3 15h18"} />
        </svg>
      </button>
      <div id="main-links" onClick={() => setOpen(false)}>{children}</div>
    </nav>
  );
}
