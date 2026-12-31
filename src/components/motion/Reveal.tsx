"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealVariant = "up" | "fade" | "rule" | "clip";

interface RevealProps {
  children?: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

const variantClasses: Record<RevealVariant, string> = {
  up: "reveal-base reveal-up",
  fade: "reveal-base reveal-fade",
  rule: "reveal-rule",
  clip: "reveal-base reveal-clip",
};

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.setAttribute("data-revealed", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-revealed="false"
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(variantClasses[variant], className)}
    >
      {children}
    </div>
  );
}
