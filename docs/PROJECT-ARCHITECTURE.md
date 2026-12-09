# HIMA-TI — Project Architecture

## 1. Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript 5
- **Styling**: Tailwind CSS v4 + CSS Custom Properties (`src/styles/globals.css`)
- **Typography**: `next/font/google` (`Space_Grotesk`, `Inter`)
- **Motion & Scroll**: `gsap` (with `ScrollTrigger`) + `lenis` (single unified smooth scroll synced via GSAP ticker, respecting `prefers-reduced-motion`)
- **3D Graphics**: `three`, `@react-three/fiber`, `@react-three/drei` (dynamically imported with `ssr: false` for optimal performance)
- **Icons**: `lucide-react`

## 2. Directory Structure

```text
d:\WEBSITE HIMA-TI\
├── docs/                          # Internal brand, content, and architecture docs
├── public/
│   └── images/
│       ├── hima-ti-logo.svg       # Official unmodified SVG copied from sources/
│       └── hima-ti-logo.png       # Official unmodified PNG copied from sources/
├── sources/                       # UNTOUCHED Single Source of Truth
└── src/
    ├── app/
    │   ├── layout.tsx             # Root layout: fonts, metadata, SmoothScroll, Navbar, Footer
    │   ├── page.tsx               # Homepage (9 curated editorial sections)
    │   ├── about/page.tsx         # Identity, History, Visi & Misi, Logo Philosophy
    │   ├── divisions/page.tsx     # Detailed 6 Official Divisions showcase
    │   ├── activities/
    │   │   ├── page.tsx           # Programs & Agendas archive
    │   │   └── [slug]/page.tsx    # Individual activity detail view
    │   ├── organization/page.tsx  # Full 2026/2027 Cabinet & Interactive Directory (86 members)
    │   └── contact/page.tsx       # Secretariat, Email, Phone, Collaboration inquiry
    ├── components/
    │   ├── layout/                # Navbar, MobileMenu, Footer, PageHeader
    │   ├── motion/                # SmoothScrollProvider, RevealText, MagneticButton
    │   ├── three/                 # HeroSculpture (I+T folded 3D geometry), HeroCanvas
    │   ├── sections/              # Homepage sections 01–09 (modular, one file per section)
    │   └── ui/                    # OfficialLogo, EditorialPlaceholder, SectionLabel, Divider
    ├── data/
    │   ├── organization.ts        # Identity, Visi/Misi, Slogans, Logo Philosophy, Contact
    │   ├── divisions.ts           # 6 official divisions + leadership & member counts
    │   ├── leadership.ts          # Full 2026/2027 DPH + all 86 members from SK (no NIM)
    │   └── activities.ts          # Documented ART agendas + structured documentation slots
    └── styles/
        └── globals.css            # Design tokens, editorial grid, grain overlay, motion utils
```

## 3. Scroll & Animation Architecture

- **Single Scroll Engine**: `Lenis` manages smooth wheel scrolling and drives `ScrollTrigger.update` via `gsap.ticker.add`. `gsap.ticker.lagSmoothing(0)` prevents desync.
- **Reduced Motion**: If `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, Lenis and scroll-hijacking pins are disabled gracefully.
- **Responsive Motion**: Horizontal scrolling (`Our Divisions`) and pinned storytelling (`Our Spirit`) use `gsap.matchMedia()` so desktop (`>= 1024px`) gets the full immersive pinned/horizontal experience while mobile/tablet gets clean, natural vertical editorial flow.
- **Cleanup**: Every GSAP animation uses `gsap.context()` inside `useEffect` with `ctx.revert()` on unmount.
