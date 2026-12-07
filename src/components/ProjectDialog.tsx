"use client";

import { useId, useRef, type ReactNode } from "react";
import styles from "../app/Portfolio.module.css";

export default function ProjectDialog({ name, children }: { name: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  return (
    <article className={styles.project}>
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
