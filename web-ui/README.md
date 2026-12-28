# web-ui (MoonCellar Web React + SCSS UI Kit)

Reusable, framework-agnostic React + SCSS component library extracted from `MoonCellar/apps/web/src/lib/shared/ui/`.

## Contents

- `styles/` — SCSS design system partials (`_colors.scss`, `_media.scss`, `_mixins.scss`, `_variables.scss`, `_animations.scss`, `index.scss`, `reset.scss`, `root.scss`). Token variables are forwarded from `../tokens/vars/`.
- `src/provider.tsx` — `WebUIProvider` and `useWebUI()` adapter context for routing, images, viewport breakpoints, expand panels, recent emojis, and scroll position restoration. Works out of the box with HTML/browser defaults in any React app, or can be bound to Next.js (`next/link`, `next/image`, `next/navigation`) and app stores.
- `src/primitives.tsx` — RSC-safe `"use client"` wrappers (`WebUILink`, `WebUIImage`) so Server Components can render `Button`, `Breadcrumbs`, `Chip`, `Cover`, `Avatar`, `StatRows`, and `Tabs` without needing `"use client"`.
- `src/components/` — 71 domain-free UI components (including the `svg/` icon set, forms/fields, tables, modals, drawers, popovers, dropdowns, tabs, pagination, scrollbars, sortable grids, skeletons, toasts, tooltips, and Storybook stories).
- `src/hooks/`, `src/utils/`, `src/types/` — Shared UI hooks, helpers, and TypeScript types.

## Consuming from a web app

1. Mount `mooncellar-ui-kit` as a git submodule (e.g. `vendor/mooncellar-ui-kit`).
2. Add `@mooncellar/web-ui` (and `@mooncellar/web-ui/*`) to `tsconfig.json` `paths` pointing at `vendor/mooncellar-ui-kit/web-ui/src`.
3. Configure Sass `loadPaths` to include `vendor/mooncellar-ui-kit/web-ui/styles` with `additionalData: '@use "index.scss" as *;'`.
4. Wrap your app root in `<WebUIProvider ...>` (optional for plain React apps; recommended for Next.js to bind `next/link`, `next/image`, and `next/navigation`).
