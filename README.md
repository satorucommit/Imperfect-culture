# Imperfect Culture — Wabi-Sabi Nature

An immersive, scroll-driven interactive narrative experience built around the Japanese philosophy of **Wabi-Sabi** — the beauty of imperfection, impermanence, and incompleteness. This project is a showcase of advanced frontend animation techniques combining Framer Motion, GSAP ScrollTrigger, and Lenis smooth scrolling into a cohesive, cinematic web experience.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animation | [Framer Motion 12](https://www.framer.com/motion/) + [GSAP 3](https://gsap.com/) |
| Smooth Scroll | [Lenis 1.3](https://lenis.darkroom.engineering/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Fonts | Cormorant Garamond (serif) · Inter (sans) via `next/font` |

---

## Features

### Animation Systems

- **SVG Morphing Blob** — An organic background shape that continuously morphs between 4 hand-crafted SVG path keyframes using Framer Motion's `animate` prop, while simultaneously scaling, translating, and rotating in response to scroll progress via `useScroll` + `useTransform`.

- **Character-split Text Reveal** — Headline text is split into individual characters, each animated from `y: 110%` with staggered spring delays, creating a smooth masked typeographic entrance.

- **Scroll-velocity Border Deformation** — Bento grid cards read the real-time scroll velocity via a custom `useScrollVelocity` hook and deform their `border-radius` using CSS `border-radius` shorthand templates (`useMotionTemplate`), giving an elastic, fluid quality during fast scrolling.

- **3D Parallax Mouse Tilt** — Each bento card tracks the mouse position relative to the card bounds and applies `rotateX` / `rotateY` spring values for a real-time 3D perspective tilt effect.

- **GSAP Pinned Horizontal Scroll** — A sticky section pins itself to the viewport while GSAP ScrollTrigger drives the horizontal translation of an inner panel carousel, creating a smooth horizontal story scrolling experience.

- **GSAP Blur + Letter-spacing Reveal** — Narrative text animates from `blur(16px)` and negative letter-spacing to sharp, readable type on scroll entry, powered by GSAP stagger timelines.

- **Scroll-driven Theme Switching** — GSAP ScrollTrigger toggles a `.theme-sand` CSS class on the `body` as the user scrolls into the narrative section, transitioning the entire page palette from deep moss green to warm sand using CSS custom properties.

- **Botanical SVG Parallax** — Decorative hand-drawn botanical branch SVGs drift and rotate at a different scroll rate to the content, layered at low opacity for depth.

### UI Components

- **`CursorFollower`** — A custom spring-smoothed cursor that replaces the default OS cursor on fine-pointer devices. Expands into an organic blob shape (asymmetric `border-radius`) when hovering interactive elements, optionally displaying a `data-cursor-text` label.

- **`AmbientWidget`** — A floating control panel in the bottom-left corner offering real-time ambient audio playback (with animated waveform bars) and atmosphere sliders for volume and paper grain intensity.

- **`LenisProvider`** — A global wrapper component that initialises Lenis smooth scrolling with a custom exponential easing curve and ties it to `requestAnimationFrame`.

- **`PhilosophyShowcase`** — An interactive split-panel component presenting the Seven Aesthetic Principles of Zen design (Kanso, Fukinsei, Shibui, etc.) with animated `AnimatePresence` transitions between entries.

- **`BentoCard`** — A reusable content card combining scroll-driven image parallax, mouse tilt, velocity-based border deformation, and a greyscale-to-color hover effect.

### Visual Design

- **Paper Grain Overlay** — A fixed full-viewport SVG `feTurbulence` noise filter rendered as a CSS background, creating an organic paper-like texture at a dynamically adjustable opacity.

- **SVG Displacement Filter** — A global `feDisplacementMap` + `feTurbulence` SVG filter definition (`#wabi-sabi-wobble`) available for applying organic distortion to any element.

- **Glassmorphic Panels** — All cards and widgets use a `.glass-panel` utility class providing `backdrop-filter: blur(20px)`, subtle borders, and translucent backgrounds.

- **Dual Theme System** — The page ships with a deep moss dark theme (`--background: #121A10`) that transitions to a warm sand light theme (`--background: #DFD5C6`) mid-scroll using CSS custom property interpolation.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout: fonts, grain overlay, SVG filters, global providers
│   ├── page.tsx            # Main page: all sections, GSAP effects, scroll logic
│   └── globals.css         # Tailwind theme tokens, CSS variables, animations
├── components/
│   ├── AmbientWidget.tsx   # Audio player + atmosphere control panel
│   ├── CursorFollower.tsx  # Custom spring cursor with organic hover state
│   ├── LenisProvider.tsx   # Lenis smooth scroll initialisation wrapper
│   └── PhilosophyShowcase.tsx # Interactive Zen principles explorer
└── hooks/
    └── useScrollVelocity.ts # Spring-smoothed scroll velocity motion value
public/
└── images/                 # Organic nature photography assets
    ├── autumn_leaves.png
    ├── kintsugi_bowl.png
    ├── moss_garden.png
    ├── moss_growth.png
    ├── rock_asymmetry.png
    ├── temple_wood.png
    └── wood_texture.png
```

---

## Page Sections

| # | Section | Key Technique |
|---|---|---|
| 1 | **Hero — "The Genesis"** | SVG morphing blob, character split-text reveal, scroll telemetry |
| 2 | **Bento Grid** | Velocity border deformation, 3D mouse tilt, scroll image parallax |
| 2b | **Philosophy Showcase** | AnimatePresence tab transitions, Zen principle navigator |
| 3 | **Horizontal Exhibition** | GSAP `pin` + `scrub` horizontal scroll carousel |
| 4 | **Narrative — "The Transition"** | GSAP blur/letter-spacing reveal, scroll-driven theme switch, botanical parallax |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm / bun

### Installation

```bash
git clone <repository-url>
cd fluid-organic-ui
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the project.

### Build & Production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Custom Hook

### `useScrollVelocity`

Located at `src/hooks/useScrollVelocity.ts`. Composes three Framer Motion primitives:

1. `useScroll` — tracks raw `scrollY` position.
2. `useVelocity` — derives instantaneous velocity from `scrollY`.
3. `useSpring` — smooths the raw velocity signal with configurable spring physics (`damping: 55`, `stiffness: 200`, `mass: 0.6`) to eliminate jitter.

Returns a `MotionValue<number>` consumed by `BentoCard` for real-time border deformation.

---

## Design Tokens

Defined in `src/app/globals.css` under `@theme` and `:root`:

| Token | Value | Usage |
|---|---|---|
| `--color-moss` | `#1E291B` | Deep moss green |
| `--color-moss-dark` | `#121A10` | Page background (dark theme) |
| `--color-sand` | `#DFD5C6` | Primary text, light theme background |
| `--color-sand-light` | `#EBE4DA` | Hover states |
| `--color-sage` | `#7A8B7B` | Secondary text, accents, borders |
| `--grain-opacity` | `0.045` | Paper grain intensity (runtime-adjustable) |

---

## Deployment

The recommended deployment platform is [Vercel](https://vercel.com), the creators of Next.js.

```bash
npx vercel
```

Refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for platform-agnostic deployment options.

---

## Inspiration

This project draws from the seven core Wabi-Sabi aesthetic principles:

- **Kanso** (簡素) — Simplicity
- **Fukinsei** (不均斉) — Asymmetry
- **Shibui** (渋味) — Subtle Elegance
- **Shizen** (自然) — Naturalness
- **Yugen** (幽玄) — Grace & Mystery
- **Datsuzoku** (脱俗) — Transcending Rules
- **Seijaku** (静寂) — Quiet Stillness
