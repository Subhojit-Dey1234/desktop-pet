# Desktop Pet

A tiny animated pixel cat that lives on your desktop. It bobs, blinks, paces
back and forth across the screen, and reacts when you poke it.

## Features

- Frameless, transparent, always-on-top window that stays out of the Dock and
  taskbar
- Random pixel-cat sprite on launch (orange tabby, gray tabby, white, black)
- Idle animations: bobbing, leg movement, periodic blinking
- Autonomous walking — paces back and forth in ~100px increments, picking a
  direction based on which half of the screen it's on
- Drag to reposition; walking resumes from the new spot after you let go
- Click/poke for a squish animation and a random meow speech bubble

## Requirements

- Node.js and npm
- macOS (packaging is currently configured for a DMG; the app itself uses no
  macOS-only APIs and could run on other platforms with `npm start`)

## Development

```bash
npm install
npm start
```

This launches the app via Electron directly, no build step required.

## Building a distributable (macOS DMG)

```bash
npm install
npm run dist
```

This uses `electron-builder` to produce a `.dmg` in `dist/`. The build targets
the architecture of the machine it's built on (e.g. `arm64` on Apple
Silicon) — to support both Intel and Apple Silicon Macs from one build, run:

```bash
npx electron-builder --mac dmg --universal
```

The app icon is `build/icon.icns`, referenced via `build.mac.icon` in
`package.json`. It's checked into the repo, so no regeneration is needed to
build. To swap it for a different sprite, take any `svg/*.svg` file and pipe
it through the standard macOS icon pipeline: render an SVG to a 1024x1024 PNG
(e.g. via `qlmanage -t -s 1024 -o build <file>.svg`), then use `sips` to
generate each required size and `iconutil -c icns` to compile them into a new
`.icns`.

### Note on Gatekeeper

The DMG produced by `npm run dist` is unsigned (no Apple Developer
certificate is configured). On another Mac, macOS Gatekeeper will block the
first launch. To open it anyway: right-click the app → **Open**, or run:

```bash
xattr -cr "/Applications/Desktop Pet.app"
```

## Project structure

- `main.js` — Electron main process: window creation, dragging, and the
  autonomous walking loop (moves the window itself, not just CSS)
- `preload.js` — exposes a minimal `window.petBridge` IPC API to the renderer
- `renderer.js` — sprite selection, idle animations, poke/drag interaction
  handling
- `index.html` / `style.css` — pet markup and CSS animations (bob, blink,
  squish)
- `svg/` — pixel-cat sprites

## Demo

![Desktop Pet demo](demo.gif)

