# MoonCellar UI Kit — Repository Rules

## Role
`MoonCellar-Team/mooncellar-ui-kit` is the **single source of truth** for shared MoonCellar UI libraries, design tokens, official brand logos, and Tauri templates consumed via git submodule across MoonCellar repositories (`MoonCellar`, `MoonCellarHub`, `generic-port`, `NarutoSP`, and native ports).

## Rules
- **Language:** Keep repository docs, code comments, commit messages, and changelog entries in English.
- **No licensed fonts:** Never commit proprietary/licensed font files (`ApercuPro`, `Pentagra`, etc.) — this repository is public.
- **Sync derived files:** Whenever you edit `tokens/design-tokens.css`, `assets/logo-*.png`, or `tauri-ui/src/*`, run `bun scripts/sync.ts` and verify `bun scripts/sync.ts --check` passes before committing.
- **Compatibility:**
  - `mcui/` must remain C++14-compatible (`CXX_STANDARD 14`) and backend-agnostic (no hard dependency on SDL2 vs SDL3).
  - `web-ui/` must remain framework-agnostic (no `next/*` imports, no app-specific stores or schemas — route framework/app bindings through `WebUIProvider`).

## Versioning & Releases (SemVer)
This repository uses **Semantic Versioning** (`MAJOR.MINOR.PATCH`) tracked in `package.json`, `CHANGELOG.md`, and annotated git tags (`vX.Y.Z`):
1. Make changes, run `bun scripts/sync.ts --check`, and verify in at least one consumer repo.
2. Bump `"version"` in `package.json` and add a matching section to `CHANGELOG.md`.
3. Commit and tag on `main`:
   ```bash
   git tag -a vX.Y.Z -m "vX.Y.Z"
   git push origin main --tags
   ```
4. Update the submodule pointer in each consumer repository (`git submodule update --remote <path>`, or `git -C <path> checkout vX.Y.Z`) and commit the updated gitlink.
