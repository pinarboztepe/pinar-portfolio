"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef } from "react";
import styles from "./AwakeningHero.module.css";

export default function AwakeningHero({ children }: { children: ReactNode }) {
  const runway = useRef<HTMLDivElement>(null);
  const sequence = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const portraitVideo = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const scrollRunway = runway.current;
    const pinnedSequence = sequence.current;
    const section = scene.current;
    const heroStage = stage.current;
    const video = portraitVideo.current;
    if (!scrollRunway || !pinnedSequence || !section || !heroStage || !video) return;

    let frame = 0;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));

    const update = () => {
      frame = 0;
      const compactDistance = scrollRunway.offsetHeight - pinnedSequence.offsetHeight;
      const scrollRegion = compactDistance > 0 ? scrollRunway : section;
      const distance = compactDistance > 0
        ? compactDistance
        : Math.max(1, section.clientHeight - heroStage.clientHeight);
      const scrollProgress = -scrollRegion.getBoundingClientRect().top / distance;
      const progress = clamp(scrollProgress);
      if (compactDistance > 0) scrollRunway.style.setProperty("--wake-progress", String(progress));
      const fade = compactDistance > 0 ? clamp((scrollProgress - 1.05) / 0.28) : clamp((progress - 0.87) / 0.13);
      section.style.setProperty("--portrait-opacity", String(1 - fade * 0.65));

      if (Number.isFinite(video.duration)) {
        const lastFrame = Math.max(0, video.duration - 0.05);
        const openingStart = Math.min(2.15, lastFrame);
        const openingEnd = Math.min(3.1, lastFrame);
        const leadIn = compactDistance > 0 ? clamp(progress / 0.18) : clamp((progress - 0.06) / 0.24);
        const opening = compactDistance > 0 ? clamp((scrollProgress - 0.18) / 0.87) : clamp((progress - 0.30) / 0.40);
        const settling = compactDistance > 0 ? clamp((scrollProgress - 1.05) / 0.18) : clamp((progress - 0.70) / 0.16);
        const target = openingStart * leadIn
          + (openingEnd - openingStart) * opening
          + (lastFrame - openingEnd) * settling;
        if (Math.abs(video.currentTime - target) > 0.025) video.currentTime = target;
      }
    };

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    video.addEventListener("loadedmetadata", scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      video.removeEventListener("loadedmetadata", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.runway} ref={runway}>
      <div className={styles.sequence} ref={sequence}>
        <section className={styles.scene} ref={scene} aria-labelledby="awakening-title">
          <div className={styles.stage} ref={stage}>
            <div className={styles.portrait}>
              <video
                ref={portraitVideo}
                src="/images/awakening.mp4"
                poster="/images/awakening-start.webp"
                preload="auto"
                muted
                playsInline
                aria-hidden="true"
              />
              <Image src="/images/awakening-portrait.webp" alt="" fill preload sizes="(max-width: 640px) 100vw, 65vw" />
            </div>
            <div className={styles.content}>
              <p>Software Developer · London</p>
              <h1 id="awakening-title">Pinar<br /> Boztepe</h1>
              <a href="#work">View work</a>
            </div>
            <span className={styles.scroll} aria-hidden="true">Scroll to wake</span>
          </div>
        </section>
        {children}
      </div>
    </div>
  );
}
