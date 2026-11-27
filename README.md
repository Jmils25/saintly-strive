# Saintly Strive

**Strive for Virtue. Live for Heaven.**

A Catholic faith app with a retro 80s 8-bit arcade aesthetic. St. Carlo Acutis walks with you as your guide through prayer, Scripture, devotion, virtue, and planning — growing closer to Christ one pixel step at a time.

<p align="center">
  <img src="design/reference/01-start.png" width="260" alt="Saintly Strive start screen" />
  <img src="design/reference/06-main-menu.png" width="260" alt="Saintly Strive main menu" />
</p>

## Status

**In development.** Currently building the foundation: design system, onboarding, and main menu.
See [`docs/build-plan.md`](docs/build-plan.md) for progress.

## Stack

- [Expo](https://expo.dev) SDK 58 · React Native · TypeScript
- Local-first — no server in v1
- Design system in Figma; tokens shared with code through a typed contract

## Running it

Requires Node.js LTS.

```bash
npm install
npm run check      # typecheck + tests
npx expo start     # then scan the QR code with Expo Go
```

## Structure

```
design/reference/   original mockups (locked)
docs/               spec, decisions, build plan, token contract
src/core/           pure TypeScript logic — validation, onboarding state machine
src/theme/          design tokens (the Figma ↔ code contract)
src/components/     UI components and their prop contract
```

## Rights

© Joshua Milstead. All rights reserved. The Saintly Strive name, artwork, and characters are not licensed for reuse.
