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
  const portraitFrames = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollRunway = runway.current;
    const pinnedSequence = sequence.current;
    const section = scene.current;
    const heroStage = stage.current;
    const video = portraitVideo.current;
    const frameDisplay = portraitFrames.current;
    const work = pinnedSequence?.querySelector("#work");
    if (!scrollRunway || !pinnedSequence || !section || !heroStage || !video || !frameDisplay) return;

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const useFrameSequence = isIOS && !reduceMotion;
    const framesPerSecond = 12;
    const frameCount = 62;
    const sheetColumns = 5;
    const sheetSize = sheetColumns * sheetColumns;
    let visibleFrame = -1;
    const sheets = useFrameSequence ? Array.from({ length: 3 }, (_, index) => {
      const sheet = new window.Image();
      sheet.addEventListener("load", scheduleUpdate);
      sheet.src = `/images/awakening-frames-${index}.webp`;
      return sheet;
    }) : [];
    if (useFrameSequence) section.dataset.frameSequence = "true";

    let frame = 0;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));

    const update = () => {
      frame = 0;
      if (work && !reduceMotion) {
        const stageBounds = heroStage.getBoundingClientRect();
        const covered = Math.max(0, Math.min(stageBounds.height, stageBounds.bottom - work.getBoundingClientRect().top));
        heroStage.style.setProperty("--work-cover", `${covered}px`);
      }

      const compactDistance = scrollRunway.offsetHeight - pinnedSequence.offsetHeight;
      const scrollRegion = compactDistance > 0 ? scrollRunway : section;
      const distance = compactDistance > 0
        ? compactDistance
        : Math.max(1, section.clientHeight - heroStage.clientHeight * 2);
      const scrollProgress = -scrollRegion.getBoundingClientRect().top / distance;
      const progress = clamp(scrollProgress);
      const fade = compactDistance > 0 ? clamp((scrollProgress - 1.05) / 0.28) : clamp((progress - 0.87) / 0.13);
      section.style.setProperty("--portrait-opacity", String(1 - fade * 0.65));

      const duration = useFrameSequence ? frameCount / framesPerSecond : video.duration;
      if (Number.isFinite(duration)) {
        const lastFrame = Math.max(0, duration - 0.05);
        const openingStart = Math.min(2.15, lastFrame);
        const openingEnd = Math.min(3.1, lastFrame);
        const leadIn = compactDistance > 0 ? clamp(progress / 0.18) : clamp((progress - 0.06) / 0.24);
        const opening = compactDistance > 0 ? clamp((scrollProgress - 0.18) / 0.87) : clamp((progress - 0.30) / 0.40);
        const settling = compactDistance > 0 ? clamp((scrollProgress - 1.05) / 0.18) : clamp((progress - 0.70) / 0.16);
        const target = openingStart * leadIn
          + (openingEnd - openingStart) * opening
          + (lastFrame - openingEnd) * settling;
        if (useFrameSequence) {
          const index = Math.min(frameCount - 1, Math.round(target * framesPerSecond));
          const sheet = sheets[Math.floor(index / sheetSize)];
          if (index !== visibleFrame && sheet.complete && sheet.naturalWidth > 0) {
            const cell = index % sheetSize;
            const cellStep = 100 / (sheetColumns - 1);
            frameDisplay.style.backgroundImage = `url("${sheet.src}")`;
            frameDisplay.style.backgroundPosition =
              `${(cell % sheetColumns) * cellStep}% ${Math.floor(cell / sheetColumns) * cellStep}%`;
            frameDisplay.dataset.frame = String(index);
            visibleFrame = index;
          }
        } else if (Math.abs(video.currentTime - target) > 0.025) {
          video.currentTime = target;
        }
      }
    };

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    video.addEventListener("loadedmetadata", scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    return () => {
      video.removeEventListener("loadedmetadata", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      for (const sheet of sheets) sheet.removeEventListener("load", scheduleUpdate);
      heroStage.style.removeProperty("--work-cover");
      delete section.dataset.frameSequence;
      delete frameDisplay.dataset.frame;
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
              <div className={styles.frames} ref={portraitFrames} aria-hidden="true" />
              <Image src="/images/awakening-portrait.webp" alt="" fill preload sizes="(max-width: 640px) 100vw, 65vw" />
            </div>
            <div className={styles.content}>
              <p>Software Developer · London</p>
              <h1 id="awakening-title">Pinar<br /> Boztepe</h1>
              <a href="#work-projects">View work</a>
            </div>
            <span className={styles.scroll} aria-hidden="true">Scroll to wake</span>
          </div>
        </section>
        {children}
      </div>
    </div>
  );
}
