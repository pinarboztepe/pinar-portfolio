"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

export default function ProjectDisclosure({ children }: { children: ReactNode }) {
  const transition = useRef<Animation | null>(null);
  const closing = useRef(false);

  function toggle(event: MouseEvent<HTMLDetailsElement>) {
    const row = event.currentTarget;
    const summary = row.querySelector("summary");
    if (!summary?.contains(event.target as Node)) return;
    if (!window.matchMedia("(max-width: 850px)").matches) return;

    event.preventDefault();
    // The sticky hero runway can make the browser anchor to content below the list.
    const root = document.documentElement;
    root.style.overflowAnchor = "none";
    const opening = !row.open || closing.current;
    const start = row.getBoundingClientRect().height;
    transition.current?.cancel();
    transition.current = null;
    closing.current = false;
    summary.focus({ preventScroll: true });
    row.open = true;
    const bounds = row.getBoundingClientRect();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      row.open = opening;
      requestAnimationFrame(() => root.style.removeProperty("overflow-anchor"));
      return;
    }

    closing.current = !opening;
    const end = opening ? bounds.height : summary.offsetHeight + bounds.height - row.clientHeight;
    const animation = row.animate(
      [{ height: start + "px", overflow: "hidden" }, { height: end + "px", overflow: "hidden" }],
      { duration: opening ? 380 : 280, easing: "cubic-bezier(.22,.75,.2,1)" }
    );
    transition.current = animation;
    animation.onfinish = () => {
      if (transition.current !== animation) return;
      requestAnimationFrame(() => root.style.removeProperty("overflow-anchor"));
      row.open = opening;
      closing.current = false;
      transition.current = null;
    };
  }

  return <details onClick={toggle}>{children}</details>;
}
