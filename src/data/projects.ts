export interface PortfolioProject {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  year: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  gridSpanClass: string;
  offsetClass?: string;
}

export const projectsData: PortfolioProject[] = [
  {
    id: "monoform",
    number: "01",
    name: "MONOFORM",
    category: "Brand Identity",
    description:
      "A refined visual identity for a contemporary furniture brand.",
    year: "2025",
    image: "/images/project-monoform.jpg",
    imageAlt:
      "Sculptural solid oak and brushed aluminum lounge chair by MONOFORM in a warm plaster gallery",
    aspectClass: "aspect-[4/3]",
    gridSpanClass: "lg:col-span-7",
  },
  {
    id: "aura",
    number: "02",
    name: "AURA",
    category: "Digital Experience",
    description:
      "An immersive digital experience for a modern lifestyle brand.",
    year: "2025",
    image: "/images/project-aura.jpg",
    imageAlt:
      "Translucent fluted glass vessels and ceramic forms catching golden-hour refraction for AURA",
    aspectClass: "aspect-[3/4]",
    gridSpanClass: "lg:col-span-5",
    offsetClass: "lg:mt-16",
  },
  {
    id: "offgrid",
    number: "03",
    name: "OFFGRID",
    category: "Art Direction",
    description:
      "A bold campaign identity for an independent streetwear label.",
    year: "2026",
    image: "/images/project-offgrid.jpg",
    imageAlt:
      "High-contrast editorial streetwear lookbook portrait for OFFGRID with rim lighting against raw concrete",
    aspectClass: "aspect-square",
    gridSpanClass: "lg:col-span-5",
  },
  {
    id: "still",
    number: "04",
    name: "STILL.",
    category: "UI/UX Design",
    description: "A considered digital platform for mindful living.",
    year: "2026",
    image: "/images/project-still.jpg",
    imageAlt:
      "Anodized dark aluminum tablet displaying the STILL. mindful living platform on raw linen and travertine",
    aspectClass: "aspect-[16/10]",
    gridSpanClass: "lg:col-span-7",
    offsetClass: "lg:mt-12",
  },
];
