# CLAUDE.md

Guidance for Claude Code working in this repository. Also read [`AGENTS.md`](AGENTS.md) (Expo's own guidance).

## What this is

**Saintly Strive** — a Catholic faith app with an 80s 8-bit arcade aesthetic. St. Carlo Acutis is the user's guide. Motto: *Strive for Virtue. Live for Heaven.* Built by Josh Milstead.

## Read before working

| File | What |
|---|---|
| [`docs/handoff-spec.md`](docs/handoff-spec.md) | The original product spec. Authoritative on look, flow, and copy. |
| [`docs/decisions.md`](docs/decisions.md) | Decisions made since. **Wins over the spec where they differ.** Holds the open questions. |
| [`docs/build-plan.md`](docs/build-plan.md) | Checkpoints and current progress |
| [`docs/token-contract.md`](docs/token-contract.md) | How Figma and code share token and prop names |
| `design/reference/` | The 8 original mockups. Locked reference — never edit. |

## Absolute rules

- **Stop at every checkpoint for Josh's approval.** Do not start the next checkpoint until he says so. Report what was done, what's verified, and what needs his decision.
- **Never redesign the visual identity** (Carlo, the Eucharist, the logo, the wordmark, the palette, cyan buttons) unless Josh asks. New screens must look like the same game.
- **Faith content stays consistent with Catholic teaching.** Never present AI as a priest, invent sacraments, or present generated opinion as Church doctrine (spec §33).
- **Never commit secrets.** No `.env` files.

## Stack

Expo SDK 58 · React Native 0.88 · React 19.3 · TypeScript 6 · Jest 30 via `jest-expo`.
These are newer than Claude's training data. **Check the versioned Expo docs before using any Expo API** (see `AGENTS.md`). Add packages with `npx expo install`, never `npm install <pkg>`.

## Architecture

- **Local-first, no server in v1.** The spec's §21–24 HTTP contracts are implemented as a typed local service with the same shapes.
- `src/core/` — pure TypeScript logic (validation, state machine, services). **No React Native or Expo imports**, so it can move to a server in Phase 5 unchanged.
- `src/theme/tokens.ts` — design tokens. The contract with Figma; names must match Figma variables (`/` → `.`).
- `src/components/contract.ts` — component props. Names must match Figma variant properties.
- `src/app/` — reserved for Expo Router routes (CP6). Put no non-route code there.

## Commands

```bash
npm run check       # typecheck + tests — run before every commit
npm test            # tests only
npx expo start      # dev server; scan the QR with Expo Go
npx expo-doctor     # project health
```

**Windows:** if `node` isn't found, the shell predates the Node install — prepend it:
`export PATH="/c/Program Files/nodejs:$PATH"` (Bash) or `$env:Path = "C:\Program Files\nodejs;" + $env:Path` (PowerShell).

## Git

- Public repo: `github.com/Jmils25/saintly-strive`.
- Commit identity is repo-local and uses the GitHub no-reply address. Never commit with a personal email.
- `npm run check` must pass before committing; CI runs the same on every push.
- No `LICENSE` file — all rights reserved — until Josh decides otherwise.
