"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import type { ServiceOffering } from "@/data/services";
import { cn } from "@/lib/utils";

interface ServiceItemProps {
  service: ServiceOffering;
  className?: string;
}

export function ServiceItem({ service, className }: ServiceItemProps) {
  const isWide = service.emphasis === "wide";
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      data-cursor="service"
      data-cursor-label={service.number}
      onClick={() => setExpanded((prev) => !prev)}
      className={cn(
        "group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden border border-border-hairline bg-bg-primary p-6 sm:p-8 lg:p-10 transition-[background-color,border-color] duration-300 ease-[var(--ease-editorial)] hover:border-text-primary hover:bg-surface-white lg:cursor-none",
        expanded && "border-text-primary bg-surface-white",
        className
      )}
    >
      {/* Oversized architectural background numeral (desktop hover reveal) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -bottom-8 hidden select-none font-display text-[8.5rem] font-bold leading-none tracking-[-0.06em] text-text-primary/[0.045] transition-all duration-500 ease-[var(--ease-editorial)] group-hover:-translate-y-3 group-hover:text-text-primary/[0.09] lg:block"
      >
        {service.number}
      </span>

      {/* Top bar: Number + expanding accent line + interactive arrow/plus */}
      <div className="relative z-10 flex items-start justify-between gap-4 border-b border-border-hairline pb-5 transition-colors duration-300 group-hover:border-text-primary/25">
        <div className="flex items-center gap-3">
          <span className="font-display text-xs font-semibold tracking-[0.14em] text-text-secondary transition-colors duration-200 group-hover:text-text-primary">
            /{service.number}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 bg-border-hairline transition-all duration-300 ease-[var(--ease-editorial)] group-hover:w-14 group-hover:bg-accent-lime",
              expanded ? "w-14 bg-accent-lime" : "w-6"
            )}
          />
        </div>

        {/* Desktop arrow */}
        <ArrowUpRight
          aria-hidden="true"
          className="hidden h-5 w-5 text-text-secondary transition-all duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text-primary lg:block"
        />

        {/* Mobile/Tablet tap indicator */}
        <button
          type="button"
          aria-expanded={expanded}
          aria-label={`${expanded ? "Collapse" : "Expand"} ${service.title} details`}
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((prev) => !prev);
          }}
          className="inline-flex h-8 w-8 items-center justify-center border border-border-hairline text-text-primary transition-colors duration-200 lg:hidden"
        >
          <Plus
            aria-hidden="true"
            className={cn(
              "h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)]",
              expanded && "rotate-45"
            )}
          />
        </button>
      </div>

      {/* Main Content + Contextual Preview Thumbnail on Desktop */}
      <div className="relative z-10 mt-8 flex items-start justify-between gap-6 sm:mt-10">
        <div className={cn(isWide ? "max-w-lg" : "max-w-md")}>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-1.5 sm:text-3xl">
            {service.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-text-secondary transition-colors duration-300 group-hover:text-text-primary/85">
            {service.description}
          </p>

          {/* Supporting detail: desktop hover reveal + mobile tap-to-expand */}
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-editorial)] lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100",
              expanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            )}
          >
            <div className="overflow-hidden">
              <p className="pt-3 text-sm leading-relaxed text-text-primary/75">
                {service.detailNote}
              </p>
            </div>
          </div>
        </div>

        {/* Contextual Visual Preview (desktop only) */}
        <div
          aria-hidden="true"
          className="relative hidden h-20 w-24 shrink-0 overflow-hidden border border-border-hairline bg-bg-dark/10 opacity-0 transition-all duration-500 ease-[var(--ease-editorial)] translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 xl:block"
        >
          <Image
            src={service.previewImage}
            alt={service.previewAlt}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Typographic Deliverable Metadata */}
      <div className="relative z-10 mt-8 flex flex-wrap gap-2 pt-4">
        {service.deliverables.map((item) => (
          <span
            key={item}
            className={cn(
              "border px-2.5 py-1 font-display text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 group-hover:border-text-primary/35 group-hover:bg-bg-primary group-hover:text-text-primary",
              expanded
                ? "border-text-primary/35 bg-bg-primary text-text-primary"
                : "border-border-hairline text-text-secondary"
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
