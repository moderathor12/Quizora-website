# Quizora Official Website — Creative Direction

## 1. Design Thesis

**Every question deserves a stage, not a form.**

Quizora exists because classroom assessment and interactive learning shouldn't depend on Wi-Fi, cloud accounts, or subscription walls. The official website translates that conviction into an editorial, tactile, interactive product experience: **Apple's typographic discipline and spatial clarity**, paired with **kinetic product storytelling** inspired by modern interactive educational platforms (such as lutfy.az), anchored in **Quizora's own dual-product identity** (Studio + Viewer connected by `.quizx`).

---

## 2. Target Audience

1. **Teachers & Educators** — Need fast, distraction-free quiz authoring and reliable offline classroom presentation on Windows projectors/PCs.
2. **School IT & Institutional Coordinators** — Care about zero-login privacy, local SQLite storage, `.quizx` security validation, and offline Windows deployment (NSIS/MSI).
3. **Independent Creators & Trainers** — Want rich question types (6 formats), media support (image, audio, video), and clean presentation themes without cloud lock-in.

---

## 3. Brand Attributes

- **Precise** — Crisp 1px hairlines, deliberate spacing, exact product terminology.
- **Confident** — Large editorial headlines, unhurried whitespace, zero hype or fake social proof.
- **Tactile** — Interactive UI previews, live playable mini-quiz, tangible `.quizx` package anatomy.
- **Offline-First & Trustworthy** — Transparent about local storage (IndexedDB in Studio, SQLite in Viewer) and zero-account privacy.
- **Coherent** — Studio (Create) and Viewer (Present) feel like two halves of one instrument.

---

## 4. Visual References & Synthesis

- **Apple Design (`apple-design` skill)**:
  - *Simplicity & Hierarchy* (`design-principles.md`): Every element earns its place; branding defers to content (`branding.md › Best practices`).
  - *Typography* (`typography.md`): System font stack (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Inter`), tight display tracking, generous line-height on body text, no thin/ultralight weights for small text.
  - *Color & Contrast* (`color.md`, `accessibility.md`): Minimum 4.5:1 contrast for all text pairs in both light and dark surfaces; semantic tokens; restraint in brand accent (`#2459D6` / `#3B82F6`) reserved for primary actions and active states.
  - *Materials* (`materials.md › Liquid Glass`): Translucent frosted surfaces reserved strictly for floating navigation/toolbars, never behind body copy.
- **Interactive Storytelling (inspired by `lutfy.az`)**:
  - Live interactive demonstrations right on the homepage (no "watch a video" dead-end).
  - Step-by-step animated workflow (`Create → Export → Open → Present → Results`).
  - Clear conversion paths to Studio (web) and Viewer (Windows desktop).

---

## 5. Signature Visual Element — The "Signal Thread" (Q-Play Pulse)

Quizora's brand mark combines a **Q ring** with a **play arrow** inside it. Our signature visual element extends that geometry into a **Signal Thread**: a crisp, restrained geometric connector (a fine 1.5px line with a traveling luminous pulse node) that visually links:
- Questions to their verified answers in the interactive demo.
- **Quizora Studio** → **`.quizx` Package** → **Quizora Viewer** in the ecosystem and workflow sections.
- Active tab/step indicators without generic floating blobs or neon clutter.

---

## 6. Motion Principles

1. **Transform & Opacity Only** — Smooth 60fps compositor-friendly transitions (`cubic-bezier(0.32, 0.72, 0, 1)`).
2. **Brief & Cancellable** — Microinteractions 150–220ms; section reveals 350–500ms; never block user input (`motion.md › Providing feedback`).
3. **Purposeful Choreography** — Motion explains *how* a `.quizx` file moves from Studio to Viewer, or *which* answer was selected.
4. **Reduced Motion Respect** — `@media (prefers-reduced-motion: reduce)` disables non-essential motion while keeping all state changes instant and clear.

---

## 7. Content Strategy & Honesty Guardrails

- **Zero invented claims**: Only state implemented features verified in `Quizora` codebase (6 question types, 5 themes, 3 Viewer modes, local IndexedDB + SQLite, `.quizx` v1.0 security limits, `en`/`az` i18n, `v1.0.0`).
- **No fake testimonials, fake user counts, or fake download sizes**.
- **Contrast-first rhythm**: Alternate dark-first hero/showcase bands with clean light editorial sections so the site feels dynamic, breathable, and unmistakably crafted.
