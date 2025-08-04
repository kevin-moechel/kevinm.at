AGENTS

Build/lint/test
- Install: pnpm i
- Dev: pnpm dev (or pnpm dev:web)
- Build: pnpm build (Next app: pnpm --filter web build)
- Start: pnpm --filter web start
- Lint: pnpm lint (ultracite lint) • Format: pnpm format • Repo check: pnpm check
- Type check: pnpm check-types
- Tests: no test runner configured; add one if needed. Single-test: n/a until configured

Code style (Ultracite + Biome)
- Follow .cursor/rules/ultracite.mdc strictly; Biome config extends "ultracite" (biome.json)
- Imports: no namespace imports; prefer named; use import type/export type for types; avoid renames to same name; use node: protocol for Node builtins; prevent cycles
- Types: no any/unknown misuse; no non-null !; no TS enums/namespaces; prefer as const; consistent T[]/Array<T>; no parameter properties; avoid implicit any; use explicit, safe narrowing
- Formatting: run ultracite format; no console/debugger; const where possible; ===/!==; template literals over concat; arrow fns; no var; prefer for-of; avoid nested/complex conditionals
- React/Next: call hooks top-level with correct deps; keys in lists; avoid index keys; no img/head direct in Next; prefer semantic elements; button needs type; a11y rules per ultracite
- Naming: descriptive, camelCase for vars/fns, PascalCase for components/types, SCREAMING_SNAKE_CASE for immutable constants
- Error handling: don’t swallow errors; return typed results; throw new Error(...) with message; handle promises (no unhandled); avoid await in loops when possible
- Files ignored by tooling: .next, dist, .turbo, dev-dist, etc. Pre-commit runs ultracite format && ultracite lint

Cursor/Copilot rules to apply
- Use .cursor/rules/ultracite.mdc as authoritative for accessibility, complexity, correctness, React/TS, style, Next.js, and testing best practices
- Prefer rg/biome/ultracite for checks; avoid adding new linters without updating biome.json
