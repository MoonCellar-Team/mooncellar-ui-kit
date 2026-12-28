# Changelog

All notable changes to `MoonCellar-Team/mooncellar-ui-kit` are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/).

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
