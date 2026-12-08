"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import styles from "../app/Portfolio.module.css";

export default function ProjectDialog({ name, children }: { name: string; children: ReactNode }) {
  const row = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = row.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      element.dataset.entered = "";
      observer.disconnect();
    }, { threshold: 0.1 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={row} className={styles.project}>
      <h3>
        <button
          ref={trigger}
          type="button"
          aria-haspopup="dialog"
          className={styles.projectTrigger}
          onClick={() => dialog.current?.showModal()}
        >
          {name}
        </button>
      </h3>
      <dialog
        ref={dialog}
        className={styles.projectDialog}
        aria-labelledby={titleId}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
      >
        <header className={styles.projectDialogHeader}>
          <h2 id={titleId}>{name}</h2>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </header>
        {children}
      </dialog>
    </article>
  );
}
