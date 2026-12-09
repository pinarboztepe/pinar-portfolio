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
    const stage = element?.parentElement;
    if (!element || !cover || !section || !stage) return;
    element.dataset.scrollFolio = "";
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    let openingStart = 0;
    let turnDistance = 1;

    const measure = () => {
      const height = window.innerHeight;
      const stageTop = parseFloat(getComputedStyle(section).paddingTop);
      const bookBottom = cover.getBoundingClientRect().bottom - stage.getBoundingClientRect().top;
      const closedHold = Math.min(120, height * .16);
      turnDistance = Math.max(1, height * .23);
      openingStart = height - stageTop - bookBottom - closedHold;
      const pin = motion.matches ? 0 : Math.max(0, turnDistance - openingStart) + height * .08;
      section.style.setProperty("--folio-pin-distance", `${pin}px`);
      scheduleUpdate();
    };

    const update = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const opening = motion.matches ? 1 : Math.min(1, Math.max(0, (openingStart - top) / turnDistance));
      element.style.setProperty("--opening", String(opening));
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(cover);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", scheduleUpdate);
    motion.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", scheduleUpdate);
      motion.removeEventListener("change", measure);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      section.style.removeProperty("--folio-pin-distance");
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
