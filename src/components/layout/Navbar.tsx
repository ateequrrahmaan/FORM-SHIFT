"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { studioConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const navLinks = [
  { label: "Work", href: "#work", id: "work" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["top", "services", "work", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === "top" ? "" : entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      className={cn(
        "animate-nav-in sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 ease-[var(--ease-editorial)]",
        scrolled
          ? "border-text-primary/15 bg-bg-primary/95 backdrop-blur-sm"
          : "border-border-hairline bg-bg-primary"
      )}
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base font-bold tracking-[-0.03em] text-text-primary transition-opacity duration-200 hover:opacity-75 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-primary"
        >
          FORM<span className="text-text-secondary">/</span>SHIFT
          <sup className="ml-0.5 text-[10px] font-medium">®</sup>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                data-cursor="nav"
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group relative py-1 font-display text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-primary",
                  isActive
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-text-primary transition-transform duration-300 ease-[var(--ease-editorial)]",
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Availability + Theme Toggle + CTA */}
        <div className="hidden items-center gap-4 md:flex lg:gap-5">
          <div className="hidden items-center gap-2.5 lg:flex">
            <span
              aria-hidden="true"
              className="animate-availability h-2 w-2 rounded-full bg-accent-lime ring-1 ring-text-primary/25"
            />
            <span className="font-display text-[11px] uppercase tracking-[0.12em] text-text-secondary">
              {studioConfig.availability}
            </span>
          </div>

          <ThemeToggle />

          <Button
            href="#contact"
            variant="primary"
            className="min-h-[40px] px-5 py-2"
          >
            Let&apos;s Talk
          </Button>
        </div>

        {/* Mobile Controls: Theme Toggle + Menu Toggle */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle className="h-11 w-11" />
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-border-hairline text-text-primary transition-colors duration-200 hover:border-text-primary active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with smooth expand/collapse */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-editorial)] md:hidden",
          mobileOpen
            ? "grid-rows-[1fr] border-t border-border-hairline opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden bg-bg-primary">
          <div className="px-5 py-6">
            <div className="mb-6 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="animate-availability h-2 w-2 rounded-full bg-accent-lime ring-1 ring-text-primary/25"
              />
              <span className="font-display text-[11px] uppercase tracking-[0.12em] text-text-secondary">
                {studioConfig.availability}
              </span>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    transitionDelay: mobileOpen ? `${index * 45}ms` : "0ms",
                  }}
                  className={cn(
                    "border-b border-border-hairline py-4 font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary transition-[transform,opacity,color] duration-300 ease-[var(--ease-editorial)] hover:text-text-secondary",
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-6">
              <Button
                href="#contact"
                variant="primary"
                showArrow
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Let&apos;s Talk
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
