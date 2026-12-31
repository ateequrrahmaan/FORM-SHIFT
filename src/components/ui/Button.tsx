import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "accent" | "outline-dark";
  showArrow?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-text-primary text-bg-primary border border-text-primary hover:bg-accent-lime hover:text-[#171816] hover:border-[#171816]",
  secondary:
    "bg-transparent text-text-primary border border-text-primary/30 hover:border-text-primary hover:bg-surface-white",
  accent:
    "bg-accent-contrast text-[#171816] border border-accent-contrast hover:bg-[#f2f0e9] hover:border-[#f2f0e9]",
  "outline-dark":
    "bg-transparent text-text-contrast border border-text-contrast/30 hover:border-accent-contrast hover:text-accent-contrast",
};

export function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  showArrow = false,
  disabled = false,
  className,
  onClick,
}: ButtonProps) {
  const baseClasses = cn(
    "group inline-flex min-h-[48px] items-center justify-center gap-2.5 px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.12em] transition-[color,background-color,border-color,transform] duration-[260ms] ease-[var(--ease-editorial)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-lime disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100",
    variantClasses[variant],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-[260ms] ease-[var(--ease-editorial)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} data-cursor="cta" className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-cursor="cta"
      className={baseClasses}
    >
      {content}
    </button>
  );
}
