"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface LiquidProjectImageProps {
  id: string;
  src: string;
  alt: string;
  number: string;
  aspectClass: string;
}

export function LiquidProjectImage({
  id,
  src,
  alt,
  number,
  aspectClass,
}: LiquidProjectImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const filterId = `liquid-filter-${id}`;

  useEffect(() => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    const disp = dispRef.current;
    const turb = turbRef.current;
    if (!frame || !media || !disp || !turb) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) {
      media.style.filter = "none";
      return;
    }

    let targetScale = 0;
    let currentScale = 0;
    let currentGray = 1;
    let targetGray = 1;
    let lastX = 0;
    let lastY = 0;
    let freqX = 0.012;
    let freqY = 0.018;
    let targetFreqX = 0.012;
    let targetFreqY = 0.018;
    let rafId = 0;

    const tick = () => {
      currentScale += (targetScale - currentScale) * 0.14;
      currentGray += (targetGray - currentGray) * 0.12;
      freqX += (targetFreqX - freqX) * 0.1;
      freqY += (targetFreqY - freqY) * 0.1;

      // Gently decay displacement spike toward calm ripple while hovering
      targetScale *= 0.92;
      if (targetScale < 0.25) targetScale = 0;

      disp.setAttribute("scale", currentScale.toFixed(2));
      turb.setAttribute(
        "baseFrequency",
        `${freqX.toFixed(4)} ${freqY.toFixed(4)}`
      );

      if (currentScale > 0.25) {
        media.style.filter = `url(#${filterId}) grayscale(${(currentGray * 100).toFixed(1)}%) contrast(${(1 + currentGray * 0.06).toFixed(3)})`;
      } else {
        media.style.filter = `grayscale(${(currentGray * 100).toFixed(1)}%) contrast(${(1 + currentGray * 0.06).toFixed(3)})`;
      }

      const settled =
        currentScale < 0.15 &&
        targetScale < 0.15 &&
        Math.abs(currentGray - targetGray) < 0.005;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        disp.setAttribute("scale", "0");
        media.style.filter = `grayscale(${(targetGray * 100).toFixed(0)}%) contrast(${targetGray === 1 ? "1.06" : "1"})`;
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lastX = event.clientX;
      lastY = event.clientY;
      targetGray = 0;
      targetScale = 22;
      startLoop();
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;

      const velocity = Math.min(32, Math.hypot(dx, dy) * 1.45);
      targetScale = Math.max(targetScale, 8 + velocity * 0.72);

      const rect = frame.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (event.clientY - rect.top) / Math.max(1, rect.height);
      targetFreqX = 0.01 + nx * 0.014;
      targetFreqY = 0.014 + ny * 0.016;
      startLoop();
    };

    const handleLeave = () => {
      targetGray = 1;
      targetScale = 0;
      targetFreqX = 0.012;
      targetFreqY = 0.018;
      startLoop();
    };

    // Start in refined editorial monochrome on desktop fine-pointer
    media.style.filter = "grayscale(100%) contrast(1.06)";

    frame.addEventListener("pointerenter", handleEnter);
    frame.addEventListener("pointermove", handleMove);
    frame.addEventListener("pointerleave", handleLeave);

    return () => {
      frame.removeEventListener("pointerenter", handleEnter);
      frame.removeEventListener("pointermove", handleMove);
      frame.removeEventListener("pointerleave", handleLeave);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [filterId]);

  const numericSeed = Math.max(1, parseInt(number, 10) || 1) * 7;

  return (
    <div
      ref={frameRef}
      data-cursor="project"
      className={`relative w-full overflow-hidden border border-border-hairline bg-bg-dark/5 transition-colors duration-300 group-hover:border-text-primary/50 ${aspectClass}`}
    >
      {/* Inline SVG liquid displacement filter definition */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute"
      >
        <defs>
          <filter
            id={filterId}
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed={numericSeed}
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Media container carrying the live SVG displacement + grayscale->color */}
      <div
        ref={mediaRef}
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 55vw, 50vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.045]"
        />
      </div>

      {/* Subtle corner index badge */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 bg-bg-primary/92 px-2.5 py-1 backdrop-blur-[2px]">
        <span className="h-1.5 w-1.5 bg-text-primary transition-colors duration-300 group-hover:bg-accent-lime" />
        <span className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-text-primary">
          {number}
        </span>
      </div>
    </div>
  );
}
