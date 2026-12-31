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
│   │   ├── Navbar.tsx          # Sticky header, scroll-spy, theme toggle, mobile drawer
│   │   └── Footer.tsx          # Compact footer with back-to-top link
│   ├── theme/
│   │   ├── ThemeProvider.tsx   # View Transition circular reveal + persistence
│   │   └── ThemeToggle.tsx     # Minimal animated Sun/Moon navbar toggle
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

## Theme System (Dark & Light Mode)

- **Toggle:** Minimal Sun/Moon toggle in both desktop and mobile navbar controls (`src/components/theme/ThemeToggle.tsx`).
- **Circular Reveal Transition:** Uses the **View Transition API** (`document.startViewTransition`) to animate a smooth `820ms` circular `clip-path` expansion directly from the toggle button's screen coordinates in both directions (light ↔ dark).
- **Graceful Fallback:** Falls back to a smooth CSS colour/border transition (`theme-fallback-transition`) in browsers without View Transition support, and switches instantly when `prefers-reduced-motion: reduce` is enabled.
- **Persistence & Zero Flash:** Stores preference in `localStorage` (`formshift-theme`), falls back to OS `prefers-color-scheme`, and applies `data-theme` via an inline script in `<head>` before first paint to prevent flashing or hydration mismatches.
- **Intentional Contrast:** Semantic contrast tokens (`--bg-contrast`, `--text-contrast`, `--accent-contrast`) keep the Contact, Footer, Marquee, and Interlude sections cohesive in both Light (`#F2F0E9` / `#171816` / `#B9E83D`) and Dark (`#171816` / `#F2F0E9` / `#D2FF50`) themes.

## Contact Form Behavior

- Client- and server-side validation for full name, email format, and message length (10+ characters).
- When `CONTACT_WEBHOOK_URL` is configured (e.g., a free-tier Formspree endpoint, custom API, or Resend serverless proxy), `/api/contact` forwards the submission server-side and returns success only when the upstream endpoint accepts it.
- When `CONTACT_WEBHOOK_URL` is **not** set, `/api/contact` honestly returns HTTP `503` (`configured: false`) and the UI provides a pre-filled `mailto:` fallback link rather than pretending the message was delivered.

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

## Design Decisions

FORM/SHIFT uses an editorial-inspired visual direction
with asymmetric layouts, expressive typography, and a
restrained lime accent.

The interface is designed to balance visual creativity
with usability, responsiveness, and accessibility.

The website includes custom interactions such as kinetic
typography, liquid image displacement, scroll-linked
transitions, and a circular dark/light theme reveal.

The implementation prioritises reusable React components,
TypeScript, semantic HTML, and maintainable styling
rather than relying on a pre-built website template.

## Live Demo

- **Live Website:** [FORM/SHIFT](https://form-shift-tawny.vercel.app)
- **GitHub Repository:** [View Source Code](https://github.com/ateequrrahmaan/FORM-SHIFT)