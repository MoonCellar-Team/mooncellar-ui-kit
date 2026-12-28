# Changelog

All notable changes to `MoonCellar-Team/mooncellar-ui-kit` are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/).

## [0.2.1] - 2026-12-28

### Fixed
- `tauri-ui`: Ignore gamepad navigation actions in `useGamepadNav` when the document is hidden or unfocused so background windows do not react to controller input.

## [0.2.0] - 2026-12-28

### Added
- `assets/`: Official `MoonCellarHub` brand logo PNGs (`logo-hub-text*.png`, `logo-hub-full*.png`).
- `tauri-ui`: `BrandLogo` `brand` prop (`"mooncellar" | "mooncellarhub"`, default `"mooncellar"`) plus `BrandLogoBrand`, `logoHubText`, and `logoHubFull` exports so consumer projects can select their product wordmark/full mark directly from the UI kit.
- `tauri-ui`: Optional `onKeyDown` prop on `Input`.

### Fixed
- `tauri-ui`: Do not intercept keyboard navigation (`Arrow*`, `Enter`, `Space`, `[`, `]`) inside text inputs, textareas, or content-editable elements in `useGamepadNav`.

## [0.1.1] - 2026-12-28

### Fixed
- `web-ui`: Align `Button`, segmented `Tabs`, and `Input` heights to `--field-control-height` (40px) so toolbar controls line up cleanly while preserving `compact`, `ghost`, and `adaptive` sizing.

## [0.1.0] - 2026-12-28

### Added
- `tokens/`: Canonical MoonCellar CSS design tokens (`design-tokens.css`) and SCSS partials (`vars/`).
- `assets/`: 6 official MoonCellar brand logo PNGs (light and black variants).
- `mcui/`: C++14 Dear ImGui UI library for native game ports with CMake helper.
- `tauri-ui/`: React + CSS UI kit for Tauri 2 desktop/handheld apps with 2D gamepad navigation and reconciled `MoonCellarHub` fixes.
- `tauri-app-template/`: Multi-platform Tauri 2 + Rust + React + Vite starter template.
- `web-ui/`: 71 framework-agnostic React + SCSS components, `svg/` icon set, SCSS mixins, hooks, utils, types, 71 Storybook stories, `WebUIProvider`, and RSC-safe `WebUILink`/`WebUIImage` primitives.
- `scripts/sync.ts`: Unified token, asset, and template sync script with CI drift check (`--check`).
