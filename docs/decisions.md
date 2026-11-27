# Decisions log

Decisions made after the [handoff spec](handoff-spec.md). Where they differ from the spec, these win.
Newest first within each section. Record new decisions here when they're made — don't let them live only in chat.

## Settled — 2026-11-27

| Area | Decision | Why |
|---|---|---|
| **Platform** | React Native + Expo, TypeScript | One codebase for iOS + Android; fast iteration; fits the spec's TS/JSON-shaped contracts |
| **Backend** | **Local-first.** No server in v1. The §21–24 API contracts are implemented as a typed local service with the same request/response shapes. A server arrives in Phase 5. | Ships faster, works offline, no hosting or auth burden. Validation and onboarding logic live in `src/core/` with no React Native imports, so they move server-side unchanged. |
| **Audience** | Adults / general Catholic audience | No COPPA, not App Store Kids Category. Collect minimal data anyway. |
| **v1 scope** | Phases 1–3 only: design system, onboarding, main menu shell. The six modules open styled "Coming Soon" screens. | Realistic, demoable, honest about timing |
| **Figma's role** | Full design system + every screen. Source of truth for UI. | Least rework; components get built once |
| **Existing screens** | Rebuilt natively in Figma; the 8 PNGs sit on a locked `00 Reference` page | Flat images can't drive components or code |
| **Sprites** | Extracted from the existing PNGs as-is for now | Unblocks everything immediately. Accepted debt: soft anti-aliased edges, off-grid pixels. Contained behind the `Sprite` component, so properly authored art can replace files later without touching layout. |
| **Sequencing** | Design in Figma first; build UI after. Logic layer proceeds in parallel. | UI built against a finished design; logic has no design dependency |
| **Execution** | Both tracks run in one session, sequentially, **stopping at each checkpoint for Josh's approval** before continuing | Josh reviews every stage |
| **Repo** | Public at `github.com/Jmils25/saintly-strive` | Portfolio visibility |
| **Commit identity** | GitHub no-reply address (repo-local git config) | Keeps personal email out of public history |
| **Design frame** | 393 × 852 pt (iPhone 15/16 Pro), safe-area insets 59 top / 34 bottom | Current mainstream iPhone size |
| **Pixel scale** | 1 UI pixel = 2pt; 1 sprite pixel = 4pt (provisional) | §6's "1 pixel" press offset must be visible on a 3× display; 1pt would not be |
| **Model** | Claude Opus 5.5 for the build; flag a step first if it genuinely warrants Fable | Fable costs 2× and this is well-specified execution work |

## Calls made during the build (review at checkpoint)

| Decision | Reasoning | Reversible? |
|---|---|---|
| iPhone only (`supportsTablet: false`) | §18 targets portrait phones; iPad layouts double QA | Yes — one config flag |
| No `LICENSE` file (all rights reserved) | The Expo template's MIT license would have licensed Josh's art and brand for reuse | Yes — add one any time |
| Placeholder text `#808080`, not the mockup's `#585857` | Mockup gray is 3.0:1 on black, failing WCAG AA (4.5:1) | Yes — token |
| Error text `#FF5A5F`, not palette red `#D62128` | Palette red is 2.95:1 on black, failing AA | Yes — token |
| Expo `LICENSE` excluded; Expo `AGENTS.md` and Claude plugin setting kept | AGENTS.md correctly warns Expo APIs change every SDK | — |
| `glob`/`minimatch` moderate audit findings left in place | Dev-only tooling deep in Expo's tree; `audit fix --force` breaks the SDK pin | Revisit on SDK upgrade |

## Open — needed from Josh

| Question | Blocks |
|---|---|
| Figma edit access — API reports a **View** seat, which normally can't edit | Checkpoint 4 (all Figma work) |
| Who is the girl on the poster? Second guide, selectable avatar, or marketing only? | New-screen design |
| Tutorial content. Proposal: 4–5 Carlo dialogue panels covering the motto, the six areas, and navigation | New-screen design |
| Name rules: max length? Accents, apostrophes, hyphens allowed? (José, O'Brien, Marie-Claire) | Checkpoint 2 validator |
| Error string has no terminal period — intentional? `This name is not allowed. Please try again` | Checkpoint 2 |
| Coming Soon tiles: tappable placeholder screens (recommended) or visually disabled? | Main menu design |
| Fonts — candidates: Silkscreen, Pixelify Sans, Press Start 2P, VT323, Departure Mono (all OFL) | Checkpoint 4 |
| iOS only, or Android too, for v1? | Release |
| Apple Developer account ($99/yr)? | TestFlight |
| License: keep all-rights-reserved, or open-source the code (but not the art)? | Nothing yet |
| Poster says "Fall 2026" (ends Dec 20) — treat as beta date, or update the poster? | Marketing |
