export interface SocialLink {
  label: string;
  href: string;
}

export const studioConfig = {
  name: "FORM/SHIFT®",
  year: "2026",
  availability: "Available for Q1/Q2 2026",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@formshift.studio",
  location:
    process.env.NEXT_PUBLIC_STUDIO_LOCATION || "Copenhagen / Remote Worldwide",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact",
  socials: [
    {
      label: "Instagram",
      href:
        process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "https://instagram.com",
    },
    {
      label: "Behance",
      href: process.env.NEXT_PUBLIC_SOCIAL_BEHANCE || "https://behance.net",
    },
    {
      label: "LinkedIn",
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://linkedin.com",
    },
  ] satisfies SocialLink[],
} as const;
