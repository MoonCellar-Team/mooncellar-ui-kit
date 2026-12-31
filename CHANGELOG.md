# Changelog

All notable changes to `MoonCellar-Team/mooncellar-ui-kit` are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/).

## [0.5.0] - 2027-01-01

### Added
- `tauri-ui`: `GamepadGlyph` component (`A`/`B`/`X`/`Y`, `LB`/`RB`, `LT`/`RT`, `MENU`/`VIEW`/`R3`) styled strictly with MoonCellar design tokens.
- `tauri-ui`: `TvHud` bottom controller prompt bar and `TvTwoPane` two-pane console layout with `LT`/`RT` rail hints and token-aligned borders/surfaces.
- `tauri-ui`: `useGamepadActions` hook in `gamepad.tsx` for extended TV/Gamepad actions (`X`, `Y`, `LT`, `RT`, `Menu`, `View`, `R3`) alongside `useGamepadNav`.

## [0.4.0] - 2026-12-31

### Added
- `web-ui`: `SvgSortAsc` and `SvgSortDesc` sort-direction icons.

### Changed
- `web-ui`: `SortControl` order toggle button now uses `SvgSortAsc` / `SvgSortDesc` instead of `SvgChevron` so it is visually distinct from the adjacent `Dropdown` chevron.
- `web-ui`: Documented in `Button/CLAUDE.md` that `compact` is opt-in only on explicit user request.

## [0.3.2] - 2026-12-31

### Changed
- `tauri-ui`: Redesign `Select` (`mc-dropdown`) trigger, floating popover menu, search box, and option rows — align trigger chrome with `Input`/`Textarea`, replace the solid red reset pill and heavy chevron with refined stroke-based controls, add a search icon, and replace the bordered dot indicator with a crisp SVG checkmark badge and tinted selected row highlight.

## [0.3.1] - 2026-12-30

### Fixed
- `tauri-ui`: Expose optional `spellCheck` prop on `Textarea` so callers can disable spellcheck underlines on raw cookies, tokens, and JSON.

## [0.3.0] - 2026-12-30

### Added
- `tauri-ui`: `IconButton` component with strict `1:1` aspect ratio (`aspect-ratio: 1 / 1`) and CSS custom properties (`--mc-icon-btn-size`, `--mc-icon-btn-pad`, `--mc-icon-btn-icon`) for responsive scaling inside compact cards.
- `tauri-ui`: `SubTabs`, `CodeBox`, `LoadingState`, `Spinner`, `Textarea`, `Chip`, and `ChipList` components.
- `tauri-ui`: Additional `Icon` glyphs (`edit`, `export`, `trash`, `check-square`, `zoom-in`, `search`, `external-link`, `copy`) plus optional `className` prop.

### Fixed
- `tauri-ui`: Fix `ToggleSwitch` active knob translation (`translateX(100%)`).
- `tauri-ui`: Align `Input` text color, single-line height (`--field-control-height`), full-width flex behavior inside `Box`/`Modal`, and italic placeholder styling for `Input`, `Textarea`, and `Select`.
- `tauri-ui`: Allow open `Select` dropdowns inside `Modal` to render above modal chrome without clipping.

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
