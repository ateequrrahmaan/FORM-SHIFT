import { ArrowUp } from "lucide-react";
import { studioConfig } from "@/lib/config";
import { Reveal } from "@/components/motion/Reveal";

const footerNav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border-contrast bg-bg-contrast text-text-contrast">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
        <Reveal variant="up">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            {/* Logo & Copyright */}
            <div className="flex flex-col gap-2">
              <a
                href="#top"
                className="font-display text-base font-bold tracking-[-0.03em] text-text-contrast transition-opacity duration-200 hover:opacity-80"
              >
                FORM<span className="text-text-contrast/50">/</span>SHIFT
                <sup className="ml-0.5 text-[10px] font-medium">®</sup>
              </a>
              <p className="text-xs text-text-contrast/55">
                © {studioConfig.year} {studioConfig.name} All rights reserved.
              </p>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6"
            >
              {footerNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-cursor="nav"
                  className="group relative py-0.5 font-display text-xs uppercase tracking-[0.14em] text-text-contrast/75 transition-colors duration-200 hover:text-accent-contrast"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-accent-contrast transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-x-100"
                  />
                </a>
              ))}
            </nav>

            {/* Socials & Back to Top */}
            <div className="flex flex-wrap items-center justify-between gap-6 md:justify-end">
              <div className="flex items-center gap-5">
                {studioConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative py-0.5 font-display text-xs uppercase tracking-[0.12em] text-text-contrast/65 transition-colors duration-200 hover:text-text-contrast"
                  >
                    <span>{social.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-text-contrast transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-x-100"
                    />
                  </a>
                ))}
              </div>

              <a
                href="#top"
                data-cursor="cta"
                aria-label="Back to top"
                className="group inline-flex min-h-[40px] items-center gap-2 border border-text-contrast/25 px-3.5 py-2 font-display text-[11px] uppercase tracking-[0.14em] text-text-contrast transition-colors duration-200 hover:border-accent-contrast hover:bg-accent-contrast hover:text-[#171816] active:scale-[0.98]"
              >
                <span>Top</span>
                <ArrowUp
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
