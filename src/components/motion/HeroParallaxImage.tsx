"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface HeroParallaxImageProps {
  src: string;
  alt: string;
}

export function HeroParallaxImage({ src, alt }: HeroParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    if (reducedMotion || !isDesktop) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      // Restrained parallax capped at 24px so it adds depth without distracting
      const offset = Math.min(24, Math.max(-24, scrollY * 0.06));
      node.style.setProperty("--hero-parallax-y", `${offset.toFixed(2)}px`);
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ animationDelay: "260ms" }}
      className="animate-hero-clip group relative aspect-[3/4] w-full overflow-hidden bg-bg-dark/10"
    >
      <div
        style={{
          transform: "translate3d(0, var(--hero-parallax-y, 0px), 0)",
        }}
        className="relative h-[106%] w-full -top-[3%] transition-transform duration-500 ease-out"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
