"use client";

import { useEffect, useRef } from "react";
import { motionConfig } from "@/lib/motion";

interface KineticLine {
  words: Array<{
    text: string;
    weight: number;
  }>;
  delayMs: number;
}

const HEADLINE_LINES: KineticLine[] = [
  {
    words: [
      { text: "WE", weight: 0.85 },
      { text: "MAKE", weight: 1.0 },
      { text: "IDEAS", weight: 1.35 },
    ],
    delayMs: 140,
  },
  {
    words: [{ text: "IMPOSSIBLE", weight: 1.15 }],
    delayMs: 220,
  },
  {
    words: [
      { text: "TO", weight: 0.9 },
      { text: "IGNORE.", weight: 1.4 },
    ],
    delayMs: 300,
  },
];

interface CharBody {
  el: HTMLSpanElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  weight: number;
  homeX: number;
  homeY: number;
}

export function KineticHeadline() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || !isDesktop || reducedMotion) return;

    const charEls = Array.from(
      heading.querySelectorAll<HTMLSpanElement>("[data-kinetic-char]")
    );

    const bodies: CharBody[] = charEls.map((el) => ({
      el,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      vRot: 0,
      weight: Number(el.dataset.weight || "1"),
      homeX: 0,
      homeY: 0,
    }));

    const measureHomes = () => {
      for (const body of bodies) {
        const prevTransform = body.el.style.transform;
        body.el.style.transform = "translate3d(0,0,0)";
        const rect = body.el.getBoundingClientRect();
        body.homeX = rect.left + rect.width * 0.5 + window.scrollX;
        body.homeY = rect.top + rect.height * 0.5 + window.scrollY;
        body.el.style.transform = prevTransform;
      }
    };

    // Wait for initial assembly animation to settle before measuring rest positions
    const measureTimer = window.setTimeout(measureHomes, 950);
    window.addEventListener("resize", measureHomes, { passive: true });

    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;
    let rafId = 0;

    const { stiffness, damping, proximityRadius, maxRepel, maxSkewDeg } =
      motionConfig.spring;

    const tick = () => {
      let anyMoving = false;
      const docPointerX = pointerX + window.scrollX;
      const docPointerY = pointerY + window.scrollY;

      for (const body of bodies) {
        let targetX = 0;
        let targetY = 0;
        let targetRot = 0;

        if (pointerActive && body.homeX !== 0) {
          const dx = body.homeX - docPointerX;
          const dy = body.homeY - docPointerY;
          const dist = Math.hypot(dx, dy);

          if (dist < proximityRadius && dist > 0.001) {
            const influence = (1 - dist / proximityRadius) ** 2;
            const force = influence * maxRepel * body.weight;
            targetX = (dx / dist) * force;
            targetY = (dy / dist) * force;
            targetRot = (dx / proximityRadius) * influence * maxSkewDeg * body.weight;
          }
        }

        body.vx = (body.vx + (targetX - body.x) * stiffness) * damping;
        body.vy = (body.vy + (targetY - body.y) * stiffness) * damping;
        body.vRot = (body.vRot + (targetRot - body.rot) * stiffness) * damping;

        body.x += body.vx;
        body.y += body.vy;
        body.rot += body.vRot;

        const moving =
          Math.abs(body.x) > 0.05 ||
          Math.abs(body.y) > 0.05 ||
          Math.abs(body.rot) > 0.05 ||
          Math.abs(body.vx) > 0.05 ||
          Math.abs(body.vy) > 0.05;

        if (moving) {
          anyMoving = true;
          body.el.style.transform = `translate3d(${body.x.toFixed(2)}px, ${body.y.toFixed(2)}px, 0) rotate(${body.rot.toFixed(2)}deg)`;
        } else if (body.el.style.transform !== "") {
          body.x = 0;
          body.y = 0;
          body.rot = 0;
          body.el.style.transform = "";
        }
      }

      if (anyMoving || pointerActive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerActive = true;
      startLoop();
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      startLoop();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.clearTimeout(measureTimer);
      window.removeEventListener("resize", measureHomes);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <h1
      ref={headingRef}
      id="hero-heading"
      aria-label="WE MAKE IDEAS IMPOSSIBLE TO IGNORE."
      className="mt-6 font-display font-bold uppercase tracking-[-0.04em] text-text-primary leading-[0.94] text-[clamp(2.65rem,7.2vw,6.5rem)] select-none"
    >
      {HEADLINE_LINES.map((line, lineIdx) => (
        <span
          key={lineIdx}
          aria-hidden="true"
          className="block overflow-hidden py-[0.03em]"
        >
          <span
            style={{ animationDelay: `${line.delayMs}ms` }}
            className="animate-hero-line block"
          >
            {line.words.map((word, wordIdx) => (
              <span
                key={`${lineIdx}-${word.text}`}
                className="inline-block whitespace-nowrap"
              >
                {Array.from(word.text).map((char, charIdx) => (
                  <span
                    key={`${lineIdx}-${wordIdx}-${charIdx}`}
                    data-kinetic-char="true"
                    data-weight={word.weight}
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                ))}
                {wordIdx < line.words.length - 1 && (
                  <span className="inline-block w-[0.26em]">&nbsp;</span>
                )}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}
