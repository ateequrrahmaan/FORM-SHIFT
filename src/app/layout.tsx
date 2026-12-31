import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('formshift-theme');
    var theme = (stored === 'dark' || stored === 'light')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://formshift.studio"
  ),
  title: "FORM/SHIFT® — Independent Creative & Digital Design Studio",
  description:
    "An independent creative studio building distinctive identities, meaningful digital experiences and brands with a point of view.",
  keywords: [
    "FORM/SHIFT",
    "Creative Design Agency",
    "Brand Identity",
    "Digital Experiences",
    "UI/UX Design",
    "Creative Direction",
  ],
  openGraph: {
    title: "FORM/SHIFT® — We Make Ideas Impossible to Ignore.",
    description:
      "An independent creative studio building distinctive identities, meaningful digital experiences and brands with a point of view.",
    type: "website",
    locale: "en_US",
    siteName: "FORM/SHIFT®",
    images: [
      {
        url: "/images/hero-editorial.jpg",
        width: 1200,
        height: 1600,
        alt: "FORM/SHIFT® Creative Design Studio Editorial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FORM/SHIFT® — Independent Creative & Digital Design Studio",
    description:
      "We build distinctive identities and digital experiences for brands ready to move differently.",
    images: ["/images/hero-editorial.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-bg-primary text-text-primary font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
