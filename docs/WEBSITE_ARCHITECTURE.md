# Quizora Official Website — Architecture

## 1. Technology Stack

- **Framework**: **Astro 5** (static site generation, zero-JS by default on content routes, islands architecture)
- **Interactive UI Islands**: **React 19** + **TypeScript** (`client:visible` / `client:load` only where interactivity is required)
- **Styling**: **Custom CSS Design System** (`src/styles/tokens.css`, `src/styles/global.css`, `src/styles/components.css`) — no Tailwind, no heavy CSS-in-JS runtime
- **Motion**: CSS transitions + `IntersectionObserver` scroll-reveal utility + `motion` (Motion for React) for interactive islands (Mini-Quiz, Studio Showcase, Viewer Showcase, Workflow)
- **Icons**: Inline crisp SVG icons (matching 1.75px stroke weight) + official `QuizoraLogo` SVG mark

---

## 2. Route Map

| Route | Purpose | Interactive Islands |
| :--- | :--- | :--- |
| `/` | Complete 13-section product story homepage | `HeroStage`, `StudioShowcase`, `InteractiveQuizDemo`, `ViewerShowcase`, `WorkflowAnimator`, `QuestionTypesExplorer`, `FaqAccordion` |
| `/studio` | Dedicated Quizora Studio product page | `StudioShowcase` |
| `/viewer` | Dedicated Quizora Viewer product page | `ViewerShowcase` |
| `/features` | Detailed implemented capabilities & comparison | `QuestionTypesExplorer` |
| `/quizx` | `.quizx` v1.0 format anatomy, manifest & security limits | Interactive `.quizx` package inspector |
| `/download` | Official Download Center (Studio web + Viewer Windows + GitHub Releases) | Platform/architecture selector |
| `/docs` | Structured documentation hub (Quick Start, Studio, Viewer, `.quizx`) | Tabbed/filterable docs navigation |
| `/faq` | Comprehensive Frequently Asked Questions | `FaqAccordion` |
| `/about` | Quizora's local-first educational philosophy & architecture | Static editorial + Signal Thread visual |

---

## 3. Component & Layout Structure

```text
src/
├── layouts/
│   └── BaseLayout.astro       # Semantic HTML5, SEO/OG meta, Navbar, Footer, scroll-reveal observer
├── styles/
│   ├── tokens.css             # Color, typography, spacing, motion, radii tokens
│   ├── global.css             # Reset, typography classes, container, skip-link, reduced-motion
│   └── sections.css           # Shared section rhythm, grids, buttons, badges, cards
├── data/
│   └── quizora.ts             # Single source of truth for verified v1.0.0 specs, question types, FAQs, links
├── components/
│   ├── Navbar.astro           # Sticky glass header + accessible mobile drawer
│   ├── Footer.astro           # Refined multi-column footer with verified links only
│   ├── QuizoraMark.astro      # Official Q-play brand mark SVG
│   ├── SignalThread.astro     # Signature Quizora visual connector
│   └── islands/
│       ├── HeroStage.tsx              # Pointer-responsive Studio + Viewer layered preview
│       ├── StudioShowcase.tsx         # Interactive Studio tabs (Dashboard, Library, Editor, Templates, Media)
│       ├── InteractiveQuizDemo.tsx    # Real playable 4-question mini-quiz (MC, TF, MS, Fill-blank)
│       ├── ViewerShowcase.tsx         # Interactive Viewer states (.quizx load, timer, feedback, results, leaderboard)
│       ├── WorkflowAnimator.tsx       # Create → Export → Open → Present → Results animated pipeline
│       ├── QuestionTypesExplorer.tsx  # Interactive 6 implemented question types explorer
│       ├── QuizxInspector.tsx         # Interactive .quizx archive tree & manifest/security viewer
│       └── FaqAccordion.tsx           # Accessible ARIA accordion
└── pages/
    ├── index.astro
    ├── studio.astro
    ├── viewer.astro
    ├── features.astro
    ├── quizx.astro
    ├── download.astro
    ├── docs.astro
    ├── faq.astro
    └── about.astro
```

---

## 4. SEO & Performance Strategy

- Static HTML output (`output: 'static'`) deployable to any static host or GitHub Pages.
- Automatic `sitemap-index.xml` via `@astrojs/sitemap` + `public/robots.txt`.
- Page-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tags, and `SoftwareApplication` JSON-LD structured data.
- `client:visible` hydration on below-the-fold React islands so initial page load has minimal JS.
