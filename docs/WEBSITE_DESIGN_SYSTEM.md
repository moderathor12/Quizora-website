# Quizora Official Website — Design System

## 1. Color Tokens

Built by harmonizing `apple-design` semantic token discipline (`references/tokens.md`, `assets/apple-style.css`) with Quizora's brand palette (`#2459D6` primary, `#172554` deep navy, `#60A5FA` accent). All text pairs are designed to meet or exceed **4.5:1** WCAG AA contrast.

### Dark Surface Palette (Hero, Ecosystem, Viewer Showcase, Signature Bands)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--q-bg-dark` | `#090D16` | Primary dark canvas |
| `--q-bg-dark-elevated` | `#111827` | Elevated dark card / mockup window |
| `--q-bg-dark-subtle` | `#161F30` | Secondary interactive surface |
| `--q-text-dark-primary` | `#F8FAFC` | Primary text on dark (>17:1 on `#090D16`) |
| `--q-text-dark-secondary` | `#94A3B8` | Secondary text on dark (~6.8:1 on `#090D16`) |
| `--q-border-dark` | `rgba(148, 163, 184, 0.18)` | Subtle hairline borders |

### Light Surface Palette (Editorial Sections, Studio Showcase, Question Types, FAQ, Docs)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--q-bg-light` | `#FFFFFF` | Primary light canvas |
| `--q-bg-light-grouped` | `#F5F7FA` | Grouped editorial background |
| `--q-bg-light-elevated` | `#FFFFFF` | Elevated light card / UI frame |
| `--q-text-light-primary` | `#0F172A` | Primary text on light (>17:1 on `#FFFFFF`) |
| `--q-text-light-secondary` | `#475569` | Secondary text on light (~7.0:1 on `#FFFFFF`) |
| `--q-border-light` | `rgba(15, 23, 42, 0.10)` | Crisp 1px hairline border |

### Brand & Semantic Accents
| Token | Value | Role |
| :--- | :--- | :--- |
| `--q-brand` | `#2459D6` | Primary button fill on light (white text: ~6.4:1) |
| `--q-brand-hover` | `#1D4ED8` | Primary button hover |
| `--q-brand-bright` | `#3B82F6` | Primary button fill / highlight on dark |
| `--q-brand-text-light` | `#1D4ED8` | Interactive link/accent text on light (~6.7:1) |
| `--q-brand-text-dark` | `#60A5FA` | Interactive link/accent text on dark (~6.9:1) |
| `--q-success` | `#16A34A` | Correct answer / verified state |
| `--q-success-dark` | `#22C55E` | Correct answer on dark surfaces |
| `--q-warning` | `#D97706` | Caution / timer warning |
| `--q-error` | `#DC2626` | Incorrect answer / validation error |

### Floating Navigation Material (Liquid Glass-inspired)
- Light: `rgba(255, 255, 255, 0.78)` + `backdrop-filter: saturate(180%) blur(16px)`
- Dark: `rgba(9, 13, 22, 0.78)` + `backdrop-filter: saturate(180%) blur(16px)`
- Applied **only** to the sticky top navigation bar, never to body content cards.

---

## 2. Typography

- **Font Stack**:
  - `--q-font-sans`: `'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif`
  - `--q-font-mono`: `ui-monospace, 'SF Mono', Menlo, Consolas, monospace` (used for `.quizx` manifest, version tags, shortcuts)
- **Type Scale (Responsive `clamp()` + `rem`)**:
  - **Hero Display**: `clamp(2.5rem, 5.2vw, 4.5rem)` (`40px–72px`), weight `700`, line-height `1.05`, tracking `-0.03em`
  - **Section Title (H2)**: `clamp(1.875rem, 3.4vw, 3rem)` (`30px–48px`), weight `700`, line-height `1.12`, tracking `-0.025em`
  - **Subsection Title (H3)**: `clamp(1.25rem, 2vw, 1.5rem)` (`20px–24px`), weight `600`, line-height `1.25`, tracking `-0.015em`
  - **Lead / Subheadline**: `clamp(1.0625rem, 1.4vw, 1.25rem)` (`17px–20px`), weight `400`, line-height `1.55`
  - **Body**: `1.0625rem` (`17px` — Apple iOS default), weight `400`, line-height `1.6`, max measure `65ch`
  - **Caption / Eyebrow**: `0.8125rem` (`13px`), weight `600`, letter-spacing `0.04em` uppercase or `0.01em`

---

## 3. Spacing, Radii & Layout

- **Spacing Scale**: `4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128 px` (`--space-1` through `--space-11`)
- **Section Vertical Padding**: `clamp(64px, 8vw, 112px)`
- **Container Max Width**: `1200px` with `clamp(16px, 4vw, 32px)` horizontal gutter
- **Concentric Radii** (`live-activities.md` principle):
  - Outer shell/window: `22px` (`--radius-lg`)
  - Inner cards/panels: `14px` (`--radius-md`)
  - Controls/buttons/inputs: `10px` (`--radius-sm`) or `999px` (`--radius-pill`)
- **Touch & Click Targets**: Minimum `44×44px` on mobile/touch viewports (`accessibility.md › Mobility`).

---

## 4. Motion Tokens

- `--ease-apple`: `cubic-bezier(0.32, 0.72, 0, 1)`
- `--ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)`
- `--dur-fast`: `160ms` (button press, hover, focus ring)
- `--dur-base`: `320ms` (tabs, accordion, quiz option feedback)
- `--dur-reveal`: `550ms` (scroll-triggered section entrance)
- **Reduced Motion**: All `@media (prefers-reduced-motion: reduce)` rules collapse durations to `0.01ms` and disable translate/parallax transforms.

---

## 5. Responsive Breakpoints

Tested and designed intentionally for:
- `360px` & `390px` (Mobile portrait — single column, bottom-friendly tap targets, full-screen mobile drawer)
- `768px` (Tablet portrait — 2-column grids where appropriate, condensed mockups)
- `1024px` (Tablet landscape / small laptop)
- `1280px` & `1440px` (Desktop — full split-view product showcases, parallax hero depth)
