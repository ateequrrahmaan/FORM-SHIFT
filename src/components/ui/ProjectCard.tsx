import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { LiquidProjectImage } from "@/components/motion/LiquidProjectImage";

interface ProjectCardProps {
  project: PortfolioProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col">
      {/* Liquid Displacement + Grayscale-to-Colour Image Frame */}
      <LiquidProjectImage
        id={project.id}
        src={project.image}
        alt={project.imageAlt}
        number={project.number}
        aspectClass={project.aspectClass}
      />

      {/* Project Metadata */}
      <div className="mt-4 flex items-start justify-between gap-4 border-b border-border-hairline pb-5 transition-colors duration-300 group-hover:border-text-primary">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-1 sm:text-[1.75rem]">
              {project.name}
            </h3>
            <span className="border border-border-hairline px-2 py-0.5 font-display text-[10px] font-medium uppercase tracking-[0.14em] text-text-secondary transition-colors duration-200 group-hover:border-text-primary group-hover:text-text-primary">
              {project.category}
            </span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-text-secondary transition-colors duration-300 group-hover:text-text-primary/80 sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2 pt-1">
          <span className="font-display text-xs tracking-[0.12em] text-text-secondary">
            {project.year}
          </span>
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center border border-border-hairline text-text-primary transition-colors duration-200 group-hover:border-text-primary group-hover:bg-accent-lime group-hover:text-[#171816]"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
