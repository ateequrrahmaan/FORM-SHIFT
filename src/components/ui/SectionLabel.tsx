import { cn } from "@/lib/utils";

interface SectionLabelProps {
  text: string;
  tone?: "light" | "dark";
  className?: string;
}

export function SectionLabel({
  text,
  tone = "light",
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-[11px] font-medium uppercase tracking-[0.16em]",
        tone === "dark" ? "text-text-contrast/70" : "text-text-secondary",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-1.5 w-1.5 shrink-0",
          tone === "dark" ? "bg-accent-contrast" : "bg-text-primary"
        )}
      />
      <span>{text}</span>
    </div>
  );
}
