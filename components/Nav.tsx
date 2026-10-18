"use client";

import { useEffect, useRef, useState } from "react";
import Brand from "./Brand";
import { sectionLinks, site } from "@/lib/site";
import styles from "./Nav.module.css";

const links = [...sectionLinks, { label: "FAQ", href: "/#faq" }];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the phone menu if the window grows to desktop width
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1100px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <nav
      className={styles.nav}
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <Brand />

      <div className={styles.links}>
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className={styles.pill} href={site.links.download}>
          Get the app
        </a>
      </div>

      <button
        ref={buttonRef}
        className={styles.menuButton}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>

      <div
        id="site-menu"
        className={styles.menu}
        hidden={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {links.map((link) => (
          <a key={link.href} className={styles.menuLink} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className={`btn btn--indigo ${styles.menuCta}`} href={site.links.download}>
          Get the app
        </a>
      </div>
    </nav>
  );
}
