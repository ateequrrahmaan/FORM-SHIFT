"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      data-cursor="nav"
      suppressHydrationWarning
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "group relative inline-flex h-10 w-10 items-center justify-center border border-border-hairline bg-transparent text-text-primary transition-[color,background-color,border-color,transform] duration-200 hover:border-text-primary hover:bg-surface-elevated active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-lime",
        className
      )}
    >
      <Sun
        aria-hidden="true"
        className="h-4 w-4 transition-all duration-300 ease-[var(--ease-editorial)] [[data-theme=dark]_&]:rotate-90 [[data-theme=dark]_&]:scale-0 [[data-theme=dark]_&]:opacity-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute h-4 w-4 -rotate-90 scale-0 opacity-0 transition-all duration-300 ease-[var(--ease-editorial)] [[data-theme=dark]_&]:rotate-0 [[data-theme=dark]_&]:scale-100 [[data-theme=dark]_&]:opacity-100"
      />
    </button>
  );
}
