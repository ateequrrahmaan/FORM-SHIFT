import { studioConfig } from "@/lib/config";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/motion/Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border-contrast bg-bg-contrast text-text-contrast"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Heading & Studio Contact Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <Reveal variant="up">
              <SectionLabel text="03 / START A CONVERSATION" tone="dark" />

              <h2
                id="contact-heading"
                className="mt-5 font-display font-bold uppercase tracking-[-0.035em] text-text-contrast leading-[0.94] text-[clamp(2.5rem,5.4vw,4.75rem)]"
              >
                <span className="block">HAVE SOMETHING</span>
                <span className="block">IN MIND?</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-text-contrast/70 sm:text-lg">
                Let&apos;s turn your next idea into something worth
                remembering.
              </p>
            </Reveal>

            <Reveal
              variant="up"
              delay={140}
              className="mt-10 space-y-6 border-t border-border-contrast pt-8 lg:mt-16"
            >
              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.16em] text-text-contrast/50">
                  Direct Email
                </p>
                <a
                  href={`mailto:${studioConfig.email}`}
                  className="mt-1.5 inline-block font-display text-lg font-medium text-text-contrast transition-colors duration-200 hover:text-accent-contrast"
                >
                  {studioConfig.email}
                </a>
              </div>

              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.16em] text-text-contrast/50">
                  Studio
                </p>
                <p className="mt-1.5 text-sm text-text-contrast/80">
                  {studioConfig.location}
                </p>
              </div>

              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.16em] text-text-contrast/50">
                  Channels
                </p>
                <div className="mt-2 flex flex-wrap gap-5">
                  {studioConfig.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative py-0.5 font-display text-xs uppercase tracking-[0.14em] text-text-contrast/75 transition-colors duration-200 hover:text-accent-contrast"
                    >
                      <span>{social.label}</span>
                      <span
                        aria-hidden="true"
                        className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-accent-contrast transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-x-100"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
