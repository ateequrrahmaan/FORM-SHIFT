"use client";

import { useEffect, useRef } from "react";
import { motionConfig } from "@/lib/motion";

type CursorMode = "default" | "nav" | "project" | "service" | "cta" | "hidden";

export function MagneticCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let mode: CursorMode = "default";
    let modeLabel = "";
    let activeMagnet: HTMLElement | null = null;
    let rafId = 0;

    const applyMode = (nextMode: CursorMode, nextLabel = "") => {
      if (mode === nextMode && modeLabel === nextLabel) return;
      mode = nextMode;
      modeLabel = nextLabel;
      ring.dataset.mode = nextMode;
      label.textContent = nextLabel;
    };

    const releaseMagnet = () => {
      if (activeMagnet) {
        activeMagnet.style.transform = "";
        activeMagnet = null;
      }
    };

    const tick = () => {
      const { lerp } = motionConfig.cursor;
      currentX += (targetX - currentX) * lerp;
      currentY += (targetY - currentY) * lerp;

      ring.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      ring.style.opacity = visible && mode !== "hidden" ? "1" : "0";

      const dist = Math.hypot(targetX - currentX, targetY - currentY);
      if (dist > 0.1) {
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
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }

      const rawTarget = event.target as HTMLElement | null;
      if (!rawTarget) {
        releaseMagnet();
        applyMode("default");
        startLoop();
        return;
      }

      // Restore native cursor cleanly inside form fields
      if (rawTarget.closest("input, textarea, select, [data-cursor='native']")) {
        releaseMagnet();
        applyMode("hidden");
        startLoop();
        return;
      }

      const cursorEl = rawTarget.closest<HTMLElement>("[data-cursor]");
      const cursorType = cursorEl?.dataset.cursor as CursorMode | undefined;

      if (cursorType === "project") {
        releaseMagnet();
        applyMode("project", "VIEW PROJECT");
      } else if (cursorType === "service") {
        releaseMagnet();
        applyMode("service", cursorEl?.dataset.cursorLabel || "");
      } else if (cursorType === "nav") {
        releaseMagnet();
        applyMode("nav", "");
      } else if (cursorType === "cta" && cursorEl) {
        applyMode("cta", "");
        if (activeMagnet && activeMagnet !== cursorEl) {
          releaseMagnet();
        }
        activeMagnet = cursorEl;
        const rect = cursorEl.getBoundingClientRect();
        const relX = event.clientX - (rect.left + rect.width / 2);
        const relY = event.clientY - (rect.top + rect.height / 2);
        const { magnetStrength, magnetMaxOffset } = motionConfig.cursor;
        const pullX = Math.max(
          -magnetMaxOffset,
          Math.min(magnetMaxOffset, relX * magnetStrength)
        );
        const pullY = Math.max(
          -magnetMaxOffset,
          Math.min(magnetMaxOffset, relY * magnetStrength)
        );
        cursorEl.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0)`;
      } else {
        releaseMagnet();
        applyMode("default", "");
      }

      startLoop();
    };

    const handlePointerLeave = () => {
      visible = false;
      releaseMagnet();
      startLoop();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      releaseMagnet();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      data-mode="default"
      aria-hidden="true"
      className="magnetic-cursor pointer-events-none fixed top-0 left-0 z-[80] hidden items-center justify-center rounded-full opacity-0 [@media(hover:hover)_and_(pointer:fine)]:flex motion-reduce:hidden"
    >
      <span
        ref={labelRef}
        className="magnetic-cursor-label font-display text-center font-semibold uppercase tracking-[0.12em] leading-tight"
      />
    </div>
  );
}
