import { projectsData } from "@/data/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function Portfolio() {
  return (
    <section
      id="work"
      aria-labelledby="portfolio-heading"
      className="bg-bg-primary"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:pb-14">
          <Reveal variant="up" className="lg:col-span-7">
            <SectionLabel text="02 / SELECTED WORK" />
            <h2
              id="portfolio-heading"
              className="mt-5 font-display font-bold uppercase tracking-[-0.035em] text-text-primary leading-[0.96] text-[clamp(2.25rem,5vw,4.5rem)]"
            >
              WORK THAT SPEAKS.
            </h2>
          </Reveal>

          <Reveal
            variant="up"
            delay={100}
            className="flex flex-col justify-end lg:col-span-5"
          >
            <p className="max-w-md text-base leading-relaxed text-text-secondary sm:text-lg">
              A selection of ideas transformed into memorable experiences.
            </p>
          </Reveal>
        </div>

        {/* Animated Horizontal Divider */}
        <Reveal variant="rule" className="h-[1px] w-full bg-border-hairline" />

        {/* Asymmetric Editorial Showcase with Staggered Clip Reveal */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:mt-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-20">
          {projectsData.map((project, index) => (
            <Reveal
              key={project.id}
              variant="clip"
              delay={index * 95}
              className={cn(project.gridSpanClass, project.offsetClass)}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
