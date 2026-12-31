import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HeroParallaxImage } from "@/components/motion/HeroParallaxImage";
import { KineticHeadline } from "@/components/motion/KineticHeadline";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-border-hairline bg-bg-primary"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Coordinated Editorial Typography & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pb-2">
            <div>
              <div
                style={{ animationDelay: "80ms" }}
                className="animate-editorial-in"
              >
                <SectionLabel text="INDEPENDENT CREATIVE STUDIO / 2026" />
              </div>

              <KineticHeadline />
            </div>

            <div className="mt-8 max-w-xl sm:mt-10">
              <p
                style={{ animationDelay: "380ms" }}
                className="animate-editorial-in text-base leading-relaxed text-text-secondary sm:text-lg lg:text-xl"
              >
                We build distinctive identities and digital experiences for
                brands ready to move differently.
              </p>

              <div
                style={{ animationDelay: "460ms" }}
                className="animate-editorial-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              >
                <Button href="#work" variant="primary" showArrow>
                  Explore Our Work
                </Button>
                <Button href="#contact" variant="secondary">
                  Let&apos;s Talk
                </Button>
              </div>
            </div>

            {/* Studio Metadata Strip */}
            <div
              style={{ animationDelay: "540ms" }}
              className="animate-editorial-in mt-12 grid grid-cols-2 gap-6 border-t border-border-hairline pt-6 sm:mt-16 sm:grid-cols-3"
            >
              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                  Discipline
                </p>
                <p className="mt-1 font-display text-xs font-medium uppercase tracking-[0.08em] text-text-primary">
                  Identity &amp; Digital
                </p>
              </div>
              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                  Approach
                </p>
                <p className="mt-1 font-display text-xs font-medium uppercase tracking-[0.08em] text-text-primary">
                  Strategy-Led Craft
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                  Focus
                </p>
                <p className="mt-1 font-display text-xs font-medium uppercase tracking-[0.08em] text-text-primary">
                  Brands With a POV
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Art-Directed Editorial Visual with Clip Reveal & Parallax */}
          <div className="lg:col-span-5">
            <figure className="relative border border-border-hairline bg-surface-white p-2.5 sm:p-3">
              <HeroParallaxImage
                src="/images/hero-editorial.jpg"
                alt="Minimalist architectural studio interior with sculpted charcoal pedestal and dramatic natural light"
              />
              <figcaption
                style={{ animationDelay: "560ms" }}
                className="animate-editorial-in mt-2.5 flex items-center justify-between gap-4 px-0.5 pt-1"
              >
                <span className="font-display text-[10px] uppercase tracking-[0.15em] text-text-secondary">
                  FIG. 00 — FORM / MATERIAL / LIGHT
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 bg-accent-lime ring-1 ring-text-primary/20"
                />
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
