"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motionConfig } from "@/lib/motion";

export function HeroScrollTransition() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const darkLayerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const wordLeftRef = useRef<HTMLSpanElement>(null);
  const wordRightRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const darkLayer = darkLayerRef.current;
    const frame = frameRef.current;
    const imageWrap = imageWrapRef.current;
    const wordLeft = wordLeftRef.current;
    const wordRight = wordRightRef.current;
    const caption = captionRef.current;

    if (!section || !darkLayer || !frame || !imageWrap) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;

    if (reducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const total = viewportH + rect.height;
      const raw = (viewportH - rect.top) / total;
      const progress = Math.min(1, Math.max(0, raw));

      // Bell-like curve peaking at center of viewport for dramatic ivory -> charcoal -> ivory transition
      const darkOpacity = Math.sin(progress * Math.PI) * 0.96;
      darkLayer.style.opacity = darkOpacity.toFixed(3);

      // Expand horizontal inset smoothly from framed to full-bleed
      const insetX = isDesktop
        ? Math.max(0, (1 - Math.min(1, progress * 1.45)) * 14)
        : Math.max(0, (1 - Math.min(1, progress * 1.45)) * 5);
      frame.style.clipPath = `inset(0% ${insetX.toFixed(2)}% 0% ${insetX.toFixed(2)}%)`;

      const { minScale, maxScale, parallaxY } = motionConfig.heroTransition;
      const scale = minScale + progress * (maxScale - minScale);
      const yShift = (progress - 0.5) * parallaxY * (isDesktop ? 1 : 0.4);
      imageWrap.style.transform = `translate3d(0, ${yShift.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;

      if (wordLeft && wordRight) {
        const drift = (progress - 0.5) * (isDesktop ? 90 : 32);
        wordLeft.style.transform = `translate3d(${(-drift).toFixed(2)}px, 0, 0)`;
        wordRight.style.transform = `translate3d(${drift.toFixed(2)}px, 0, 0)`;
      }

      if (caption) {
        const capOpacity = Math.min(1, Math.max(0, (progress - 0.22) * 2.4));
        const capY = (1 - capOpacity) * 16;
        caption.style.opacity = capOpacity.toFixed(3);
        caption.style.transform = `translate3d(0, ${capY.toFixed(2)}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio visual interlude"
      className="relative overflow-hidden border-b border-border-hairline bg-bg-primary py-12 sm:py-16 lg:py-24"
    >
      {/* Dynamic background cross-fade */}
      <div
        ref={darkLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-bg-contrast opacity-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-0">
        {/* Expanding Cinematic Editorial Frame */}
        <div
          ref={frameRef}
          style={{ clipPath: "inset(0% 10% 0% 10%)" }}
          className="relative h-[46vh] min-h-[300px] max-h-[620px] w-full overflow-hidden bg-bg-contrast sm:h-[58vh] lg:h-[68vh]"
        >
          <div
            ref={imageWrapRef}
            className="relative h-[112%] w-full -top-[6%] will-change-transform"
          >
            <Image
              src="/images/hero-editorial.jpg"
              alt="Expanded architectural view of the FORM/SHIFT® studio space"
              fill
              sizes="100vw"
              className="object-cover object-center brightness-[0.82] contrast-[1.05]"
            />
          </div>

          {/* Subtle dark vignette for crisp editorial typography contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171816]/75 via-[#171816]/25 to-[#171816]/35"
          />

          {/* Scroll-Responsive Editorial Typography Overlay */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="flex flex-wrap items-center justify-center gap-x-6 font-display text-[clamp(2.5rem,9vw,7.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] text-[#f2f0e9]/95">
              <span ref={wordLeftRef} className="inline-block will-change-transform">
                FORM
              </span>
              <span className="inline-block text-accent-contrast">/</span>
              <span ref={wordRightRef} className="inline-block will-change-transform">
                SHIFT
              </span>
            </p>
          </div>

          {/* Bottom Emerging Caption */}
          <div
            ref={captionRef}
            className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-center justify-between gap-4 border-t border-[#f2f0e9]/25 pt-3 sm:right-8 sm:bottom-6 sm:left-8 lg:right-12 lg:left-12"
          >
            <span className="font-display text-[10px] uppercase tracking-[0.18em] text-[#f2f0e9]/80">
              STUDIO INTERLUDE / 2026
            </span>
            <span className="font-display text-[10px] uppercase tracking-[0.18em] text-accent-contrast">
              SCROLL TO EXPLORE CAPABILITIES ↓
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
