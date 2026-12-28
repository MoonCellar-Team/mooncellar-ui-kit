# tauri-app-template

Starter template for multi-platform **MoonCellar** apps (Desktop, Steam Deck, Mobile, Web) built on **Tauri 2 + Rust + React + Vite** with MoonCellar design tokens and built-in gamepad navigation.

`template/src/mooncellar-ui/` is kept in sync with `../tauri-ui/src/` via:

```bash
bun scripts/sync.ts
```

## Creating a new app

1. Copy `template/` into the new repository.
2. Update the app name, `identifier`, and window title in `package.json`, `src-tauri/Cargo.toml`, and `src-tauri/tauri.conf.json`.
3. Add `mooncellar-ui-kit` as a git submodule and point your imports at `vendor/mooncellar-ui-kit/tauri-ui/src` (or keep `src/mooncellar-ui` synced).
4. Run `bun install && bun run dev` for browser preview, or `./tools/linux-dist/build.sh` for a containerized Linux build.
