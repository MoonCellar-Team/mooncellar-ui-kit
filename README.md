# MoonCellar UI Kit (`mooncellar-ui-kit`)

Shared UI libraries, design tokens, official brand assets, and application templates for **MoonCellar** projects, consumed across repositories as a git submodule.

## Repository layout

| Directory | Purpose |
| --- | --- |
| `tokens/` | Canonical MoonCellar design tokens (`design-tokens.css` and SCSS partials in `vars/`) |
| `assets/` | Official MoonCellar brand logo PNGs (`logo-icon`, `logo-text`, `logo-full`, and `-black` variants; no licensed font files) |
| `mcui/` | C++14 Dear ImGui UI library for native game ports (launchers, overlays, notifications) |
| `tauri-ui/` | React + CSS UI kit for Tauri 2 desktop/handheld apps with gamepad navigation |
| `tauri-app-template/` | Starter template for multi-platform Tauri 2 + Rust + React + Vite apps |
| `web-ui/` | Framework-agnostic React + SCSS web UI kit (71 components, `svg/` icons, SCSS mixins, `WebUIProvider`, hooks, utils, types, stories) |
| `scripts/` | Synchronization tooling (`bun scripts/sync.ts [--check]`) |

## Synchronization

Whenever `tokens/design-tokens.css`, `assets/logo-*.png`, or `tauri-ui/src/*` changes, run:

```bash
bun scripts/sync.ts
```

This updates:
1. `mcui/src/mcui_tokens.h` from `tokens/design-tokens.css`
2. `tauri-ui/src/tokens.css` from `tokens/design-tokens.css`
3. `tauri-ui/src/assets/logo-*.png` from `assets/`
4. `tauri-app-template/template/src/mooncellar-ui/` from `tauri-ui/src/`

Check for drift in CI:

```bash
bun scripts/sync.ts --check
```

## Using as a git submodule

Repositories under the `MoonCellar-Team` organization can reference this repo with a relative URL (`../mooncellar-ui-kit.git`) so local SSH clones use SSH and GitHub Actions checkouts use HTTPS automatically:

```bash
git submodule add ../mooncellar-ui-kit.git <path>
```

Common mount paths:
- **MoonCellar monorepo:** `packages/ui-kit`
- **MoonCellarHub (Tauri):** `vendor/mooncellar-ui-kit`
- **Native C++ game ports:** `port/third_party/mooncellar-ui-kit`

To update a consumer to the latest `main`:

```bash
git submodule update --remote <path>
```

Or pin a consumer to a specific release tag:

```bash
git -C <path> fetch --tags
git -C <path> checkout v0.1.0
```

## Versioning & Releases

`mooncellar-ui-kit` follows **Semantic Versioning** (`vMAJOR.MINOR.PATCH`):
1. Update `"version"` in `package.json` and document changes in `CHANGELOG.md`.
2. Run `bun scripts/sync.ts --check`.
3. Create an annotated git tag (`git tag -a vX.Y.Z -m "vX.Y.Z"`) and push `main` with tags (`git push origin main --tags`).
4. Bump the submodule pointer in consumer repositories in a follow-up commit.
