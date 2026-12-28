# tauri-ui (MoonCellar Tauri UI Kit)

Shared React + CSS UI kit for MoonCellar **Tauri 2 + React + Vite** applications, styled 1-to-1 with MoonCellar's design tokens and built-in 2D gamepad navigation.

## Components (`src/index.ts`)

- **Branding & graphics:** `BrandLogo` (`brand`: `mooncellar` / `mooncellarhub`; `variant`: `text` / `icon` / `full`; `tone`: `light` / `dark`), `Icon` (24×24 outline SVG, stroke 1.8).
- **Surfaces & layout:** `Box`, `SectionTitle`, `Modal` (`default` / `wide`, scroll lock, sticky header/footer, `Scrollbar`), `Scrollbar` (`default` and `absolute` modes).
- **Controls:** `Button` (`default` / `accent` / `danger` / `ghost`), `ToggleSwitch`, `Segmented` (with `LB`/`RB` support), `Input`, `RangeSlider`, `Select` (searchable dropdown with wheel scroll containment and `Scrollbar`).
- **Data & feedback:** `ProgressBar`, `StatusBadge`, `AchievementCard`, `DeviceCode`, `ToastHost`.
- **Gamepad:** `useGamepadNav` (2D spatial focus, D-pad/stick, `A`/`B`, `LB`/`RB`), `GamepadHints` (with customizable `GamepadHintsLabels`).

## Syncing tokens & brand assets

`src/tokens.css` and `src/assets/logo-*.png` are synced from the repository root via:

```bash
bun scripts/sync.ts
```

## Consuming from a Tauri app

Mount `mooncellar-ui-kit` as a git submodule (e.g. `vendor/mooncellar-ui-kit`) and alias `@mooncellar/tauri-ui` (or `./mooncellar-ui`) to `vendor/mooncellar-ui-kit/tauri-ui/src` in `vite.config.ts` and `tsconfig.json`.
