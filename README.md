# FORM/SHIFT® — Creative Design Agency Website

An independent creative & digital design studio homepage built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

> "We make ideas impossible to ignore."

## Overview

This project showcases a distinctive editorial studio identity with asymmetric layouts, bespoke imagery, responsive typography, an accessible validated contact flow, and experimental GPU-composited motion design.

### Sections

1. **Hero (`#top`)** — Asymmetric editorial composition with pointer-responsive kinetic typography, coordinated initial reveal, primary/secondary CTAs, studio metadata strip, and framed architectural visual with subtle scroll parallax.
2. **Studio Interlude** — Scroll-linked cinematic transition expanding the editorial plate toward full-bleed width with an ivory-to-charcoal background cross-fade.
3. **Services (`#services`)** — Asymmetric 12-column grid for **Brand Identity**, **Digital Experiences**, **UI/UX Design**, and **Creative Direction**, with oversized hover numerals, desktop preview thumbnails, and mobile tap-to-expand details.
4. **Interactive Marquee** — Dual-row alternating typographic strip influenced by scroll velocity and pointer hover.
5. **Selected Work (`#work`)** — Staggered editorial showcase for **MONOFORM**, **AURA**, **OFFGRID**, and **STILL.** using varied aspect ratios and SVG liquid image displacement with grayscale-to-colour hover transitions.
6. **Contact (`#contact`)** — Dark contrast section with a controlled, client- and server-validated inquiry form backed by a configurable API route (`/api/contact`).
7. **Footer** — Compact dark footer with navigation, configurable social links, and smooth back-to-top anchor.

## Tech Stack

- **Framework:** Next.js 16.5.3 (App Router, Turbopack)
- **UI:** React 19.3.1, TypeScript 5
- **Styling:** Tailwind CSS v4 (`@theme inline` design tokens)
- **Typography:** `Space Grotesk` (display) & `DM Sans` (body) via `next/font/google`
- **Icons:** `lucide-react`
- **Images:** `next/image` with responsive `sizes` and local optimized assets in `public/images/`
- **Motion:** Zero external animation libraries — CSS custom properties, keyframes, `IntersectionObserver`, SVG `<feDisplacementMap>`, and `requestAnimationFrame`

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts    # Configurable contact submission endpoint
│   ├── globals.css             # Design tokens, motion keyframes, reduced-motion rules
│   ├── layout.tsx              # Fonts, SEO metadata, Open Graph & Twitter cards
│   └── page.tsx                # Semantic page composing sections & motion layers
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky header, scroll-spy, mobile drawer
│   │   └── Footer.tsx          # Compact footer with back-to-top link
│   ├── motion/
│   │   ├── HeroParallaxImage.tsx
│   │   ├── HeroScrollTransition.tsx
│   │   ├── InteractiveMarquee.tsx
│   │   ├── KineticHeadline.tsx
│   │   ├── LiquidProjectImage.tsx
│   │   ├── MagneticCursor.tsx
│   │   ├── Reveal.tsx
│   │   └── ScrollProgress.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Portfolio.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── ContactForm.tsx
│       ├── ProjectCard.tsx
│       ├── SectionLabel.tsx
│       └── ServiceItem.tsx
├── data/
│   ├── projects.ts             # Portfolio project metadata
│   └── services.ts             # Service offering metadata
└── lib/
    ├── config.ts               # Environment-configurable studio details
    ├── motion.ts               # Shared easing, spring, and velocity constants
    └── utils.ts                # Class name utility
```

## Getting Started

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

```bash
npx tsc --noEmit   # TypeScript type-checking
npm run lint       # ESLint checks
npm run build      # Production build
npm run start      # Serve production build locally
```

## Environment Variables

Copy `.env.example` to `.env.local` if you want to customize studio details or connect a contact webhook:

| Variable | Required | Description |
| --- | --- | --- |
| `CONTACT_WEBHOOK_URL` | Optional | Server-side webhook URL to forward validated contact submissions. If unset, `/api/contact` returns HTTP `503` (`configured: false`) and the form shows an honest `mailto:` fallback rather than faking delivery. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional | Client-side endpoint override (defaults to `/api/contact`). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Displayed studio email & `mailto:` target (defaults to `hello@formshift.studio`). |
| `NEXT_PUBLIC_STUDIO_LOCATION` | Optional | Studio location line in the Contact section. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL used for `metadataBase` in Open Graph / Twitter metadata. |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` | Optional | Instagram profile URL. |
| `NEXT_PUBLIC_SOCIAL_BEHANCE` | Optional | Behance profile URL. |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Optional | LinkedIn profile URL. |

## Accessibility & Performance

- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`) and proper heading hierarchy (`h1` → `h2` → `h3`).
- Keyboard-accessible navigation, mobile drawer (`Escape` to close), `aria-expanded` / `aria-invalid` / `aria-describedby`, and `focus-visible` outlines.
- Full `@media (prefers-reduced-motion: reduce)` compliance across CSS animations, kinetic typography, parallax, marquee, liquid filters, and custom cursor.
- Custom cursor automatically disabled on touch devices and restored to native inside form fields.
- Zero horizontal overflow (`overflow-x: hidden` on body) and responsive typography with `clamp()`.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset is automatically detected as **Next.js**.
4. Optionally configure any environment variables listed above in **Project Settings → Environment Variables**.
5. Click **Deploy**.
