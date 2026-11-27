# Build plan

Two tracks, run sequentially in one session. **Each checkpoint stops for Josh's review and approval before the next begins.**

```
Track B (code)                          Track A (design)
──────────────                          ────────────────
CP1 Foundation ─── token contract ───┐
CP2 Logic layer                      ├── shared names, no drift
                                     │
                    CP3 Sprite extraction
                    CP4 Figma foundation ◄┘
                    CP5 Figma screens
                            │
                    ┌───────┘
CP6 UI build ◄──────┘  tokens + sprites + component specs converge here
CP7 Device testing / TestFlight
```

The **token contract** ([`token-contract.md`](token-contract.md)) and **component prop contract**
(`src/components/contract.ts`) are fixed in CP1 so both tracks build against the same names.

---

## CP1 — Foundation

- [x] Node LTS installed
- [x] Git repo, privacy-safe commit identity
- [x] Mockups moved to `design/reference/`
- [x] Handoff spec preserved in `docs/handoff-spec.md`
- [x] Expo SDK 58 + TypeScript scaffold; `expo-doctor` 20/20
- [x] Token contract with colors sampled from the mockups
- [x] Component prop contract
- [x] Jest; tests enforce hex format, WCAG AA contrast, pixel-grid discipline
- [x] CI: typecheck + tests on every push
- [x] Project `CLAUDE.md`, decisions log, this plan
- [x] Pushed to `github.com/Jmils25/saintly-strive`

## CP2 — Logic layer (`src/core/`, no React Native imports)

- [ ] `displayName` validator — normalization pipeline (§8), blocklist, real-name allowlist, length rules. Heavily tested against bypass attempts *and* legitimate names (Cummings, Hoare, Kok, Phuc, José, O'Brien).
- [ ] Onboarding state machine (§12) — pure transitions, every path tested
- [ ] Storage — local persistence; onboarding resumes where it stopped (§24)
- [ ] Onboarding service — typed local implementation of the §21–24 contracts

**Review:** validator behavior on a list of test names; state-machine diagram vs. tests.

## CP3 — Sprite extraction

- [ ] Pillow installed
- [ ] Carlo, Eucharist, logo, wordmark (hero + compact), six tile icons, poster girl — cut from mockups, background grid and stars masked out
- [ ] `assets/sprites/` + inventory with dimensions
- [ ] Contact sheet for review

**Review:** contact sheet — is each sprite clean enough to ship as interim art?

## CP4 — Figma foundation *(needs Figma edit access)*

- [ ] File `Saintly Strive — Design System`, pages `00 Reference` … `06 Marketing`
- [ ] Variables created from `tokens.ts`
- [ ] Fonts chosen and tested
- [ ] Components: PixelBackground, BrandTitle, PixelButton, PixelDialog, PixelInput, PixelCard, Sprite — every state as a variant

**Review:** components and states in Figma.

## CP5 — Figma screens

- [ ] Six existing screens rebuilt at 393 × 852
- [ ] New: name-rejection state, tutorial panels, Coming Soon template, Options & About
- [ ] Onboarding state machine diagram in FigJam

**Review:** every screen, side by side with the reference PNGs.

## CP6 — UI build

- [ ] Tokens and sprites exported from Figma into the app
- [ ] Expo Router, fonts, safe areas
- [ ] Components, then screens, wired to the CP2 logic
- [ ] Starburst transition, with a reduced-motion fallback (photosensitivity)

**Review:** app running on your phone via Expo Go.

## CP7 — Device testing / release *(needs Apple Developer account)*

- [ ] EAS build, TestFlight
- [ ] App icon, splash, store listing, privacy nutrition label
