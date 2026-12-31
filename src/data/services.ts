export interface ServiceOffering {
  number: string;
  title: string;
  description: string;
  detailNote: string;
  deliverables: string[];
  previewImage: string;
  previewAlt: string;
  emphasis: "wide" | "compact";
}

export const servicesData: ServiceOffering[] = [
  {
    number: "01",
    title: "BRAND IDENTITY",
    description:
      "Strategy, visual identity, logo systems and brand guidelines.",
    detailNote:
      "Distinctive visual worlds engineered to scale effortlessly across print, product, and digital touchpoints.",
    deliverables: ["Positioning", "Wordmarks & Systems", "Design Guidelines"],
    previewImage: "/images/project-monoform.jpg",
    previewAlt: "MONOFORM brand identity preview",
    emphasis: "wide",
  },
  {
    number: "02",
    title: "DIGITAL EXPERIENCES",
    description:
      "Modern websites, digital platforms and engaging web experiences.",
    detailNote:
      "Editorial pacing, expressive motion, and resilient frontend architecture built for real-world performance.",
    deliverables: ["Editorial Web", "Interactive Platforms", "Frontend Craft"],
    previewImage: "/images/project-aura.jpg",
    previewAlt: "AURA digital experience preview",
    emphasis: "compact",
  },
  {
    number: "03",
    title: "UI/UX DESIGN",
    description:
      "User research, interface design, interaction systems and prototypes.",
    detailNote:
      "Calm, purposeful digital interfaces rooted in clarity, strong typography, and intuitive user flows.",
    deliverables: ["Product Architecture", "Design Systems", "Prototyping"],
    previewImage: "/images/project-still.jpg",
    previewAlt: "STILL. interface design preview",
    emphasis: "compact",
  },
  {
    number: "04",
    title: "CREATIVE DIRECTION",
    description:
      "Art direction, campaigns, visual storytelling and creative strategy.",
    detailNote:
      "Sharp visual concepts, photography direction, and cohesive campaign systems that define culture.",
    deliverables: ["Campaign Concepts", "Photography Direction", "Brand Voice"],
    previewImage: "/images/project-offgrid.jpg",
    previewAlt: "OFFGRID creative direction preview",
    emphasis: "wide",
  },
];
