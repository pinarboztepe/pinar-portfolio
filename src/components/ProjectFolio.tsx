"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./ProjectFolio.module.css";

export default function ProjectFolio({ count, children }: { count: number; children: ReactNode }) {
  const folio = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = folio.current;
    const cover = book.current;
    const section = element?.closest("section");
    if (!element || !cover || !section) return;
    element.dataset.scrollFolio = "";
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      // Use the section's scroll position to advance even while the cover is pinned.
      const bottom = cover.getBoundingClientRect().bottom + Math.min(0, section.getBoundingClientRect().top);
      // Leave room for the whole cover and its shadow before starting the turn.
      const closedHold = Math.min(120, height * .16);
      const turnDistance = height * .28;
      const opening = motion.matches ? 1 : Math.min(1, Math.max(0, (height - bottom - closedHold) / turnDistance));
      element.style.setProperty("--opening", String(opening));
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    motion.addEventListener("change", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      motion.removeEventListener("change", scheduleUpdate);
      window.cancelAnimationFrame(frame);
      delete element.dataset.scrollFolio;
    };
  }, []);

  return (
    <div className={styles.folio} ref={folio} id="work-projects" tabIndex={-1}>
      <div className={styles.object} ref={book} aria-hidden="true">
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
      <div className={styles.cards}>
        {children}
      </div>
    </div>
  );
}
