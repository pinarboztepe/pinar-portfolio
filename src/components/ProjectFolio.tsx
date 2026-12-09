"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import styles from "./ProjectFolio.module.css";

export default function ProjectFolio({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className={styles.folio}
      data-open={open || undefined}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus({ preventScroll: true });
      }}
    >
      <div className={styles.object} aria-hidden="true">
        <div className={styles.back} />
        <div className={styles.paper} />
        <div className={styles.paper} />
        <div className={styles.cover}>
          <span className={styles.spine} />
          <b>Project folio</b>
          <small>{count} projects</small>
        </div>
        <div className={styles.clip} />
      </div>
      <button
        className={styles.toggle}
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close folio" : "Open folio"}
      </button>
      <div className={styles.cards} id={panelId} inert={!open}>
        {children}
      </div>
    </div>
  );
}
