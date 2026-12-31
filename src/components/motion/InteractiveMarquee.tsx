"use client";

import { useEffect, useRef } from "react";
import { motionConfig } from "@/lib/motion";

const PRIMARY_PHRASES = [
  "DESIGN WITH INTENT",
  "MAKE IT MATTER",
  "THINK DIFFERENT",
  "BUILD BETTER",
];

const SECONDARY_PHRASES = [
  "FORM/SHIFT®",
  "INDEPENDENT CREATIVE STUDIO",
  "BRAND IDENTITY",
  "DIGITAL EXPERIENCES",
  "2026",
];

export function InteractiveMarquee() {
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trackA = trackARef.current;
    const trackB = trackBRef.current;
    const wrapper = wrapperRef.current;
    if (!trackA || !trackB || !wrapper) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let offsetA = 0;
    let offsetB = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let hoverFactor = 1;
    let rafId = 0;

    const {
      baseSpeedPxPerSec,
      scrollVelocityMultiplier,
      maxVelocityBoost,
      hoverSpeedFactor,
      velocityDecay,
    } = motionConfig.marquee;

    const handleScroll = () => {
      const nextY = window.scrollY;
      const delta = Math.abs(nextY - lastScrollY);
      lastScrollY = nextY;
      scrollBoost = Math.min(
        maxVelocityBoost,
        scrollBoost + delta * scrollVelocityMultiplier * 8
      );
    };

    const handleEnter = () => {
      hoverFactor = hoverSpeedFactor;
    };

    const handleLeave = () => {
      hoverFactor = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      scrollBoost *= velocityDecay;
      if (scrollBoost < 0.2) scrollBoost = 0;

      const speed = (baseSpeedPxPerSec + scrollBoost) * hoverFactor;

      const widthA = trackA.scrollWidth / 2;
      const widthB = trackB.scrollWidth / 2;

      if (widthA > 0) {
        offsetA -= speed * dt;
        if (offsetA <= -widthA) offsetA += widthA;
        trackA.style.transform = `translate3d(${offsetA.toFixed(2)}px, 0, 0)`;
      }

      if (widthB > 0) {
        offsetB += speed * 0.82 * dt;
        if (offsetB >= 0) offsetB -= widthB;
        trackB.style.transform = `translate3d(${offsetB.toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("scroll", handleScroll, { passive: true });
    wrapper.addEventListener("pointerenter", handleEnter);
    wrapper.addEventListener("pointerleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      wrapper.removeEventListener("pointerenter", handleEnter);
      wrapper.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-label="Studio manifesto"
      className="group overflow-hidden border-y border-border-contrast bg-bg-contrast py-6 text-text-contrast select-none sm:py-8"
    >
      {/* Row 1 — Moves Left */}
      <div className="overflow-hidden">
        <div
          ref={trackARef}
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={`row-a-${copyIdx}`}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-center"
            >
              {PRIMARY_PHRASES.map((phrase) => (
                <span
                  key={`${copyIdx}-${phrase}`}
                  className="inline-flex items-center font-display text-[clamp(1.65rem,4vw,3.5rem)] font-bold uppercase tracking-[-0.03em] text-text-contrast transition-colors duration-300 group-hover:text-accent-contrast"
                >
                  <span className="px-5 sm:px-8">{phrase}</span>
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 bg-accent-contrast"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — Moves Right */}
      <div className="mt-3 overflow-hidden border-t border-text-contrast/15 pt-3 sm:mt-4 sm:pt-4">
        <div
          ref={trackBRef}
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={`row-b-${copyIdx}`}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-center"
            >
              {SECONDARY_PHRASES.map((phrase) => (
                <span
                  key={`${copyIdx}-${phrase}`}
                  className="inline-flex items-center font-display text-xs font-medium uppercase tracking-[0.22em] text-text-contrast/65 sm:text-sm"
                >
                  <span className="px-5 sm:px-7">{phrase}</span>
                  <span
                    aria-hidden="true"
                    className="text-accent-contrast"
                  >
                    —
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
