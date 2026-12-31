import { servicesData } from "@/data/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceItem } from "@/components/ui/ServiceItem";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-border-hairline bg-bg-primary"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-14">
          <Reveal variant="up" className="lg:col-span-7">
            <SectionLabel text="01 / WHAT WE DO" />
            <h2
              id="services-heading"
              className="mt-5 font-display font-bold uppercase tracking-[-0.035em] text-text-primary leading-[0.96] text-[clamp(2.25rem,5vw,4.5rem)]"
            >
              <span className="block">GOOD IDEAS.</span>
              <span className="block">GREAT EXECUTION.</span>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={100} className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-text-secondary sm:text-lg">
              From the first sketch to the final interaction, we create work
              that moves brands forward.
            </p>
          </Reveal>
        </div>

        {/* Animated Horizontal Divider */}
        <Reveal variant="rule" className="h-[1px] w-full bg-border-hairline" />

        {/* Asymmetric Editorial Grid with Staggered Reveal */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12">
          {servicesData.map((service, index) => (
            <Reveal
              key={service.number}
              variant="up"
              delay={index * 90}
              className={cn(
                service.emphasis === "wide" ? "lg:col-span-7" : "lg:col-span-5"
              )}
            >
              <ServiceItem service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
