# Algorithm Visualiser

A step-by-step visualiser for sorting, searching and (stretch goal) graph
traversal algorithms. Plain HTML, CSS and JavaScript (ES modules) — no
frameworks, no CSS libraries, no build step.

## How to run

This is a static site with no build step.

1. Open the project folder in VS Code.
2. Install the "Live Server" extension if you don't have it.
3. Right-click `index.html` and choose **Open with Live Server**.

Alternatively, open `index.html` directly in a browser — module imports
require the page to be served over `http://`, not `file://`, so Live Server
(or any static file server) is recommended over double-clicking the file.

## How to run tests

Tests use Node's built-in test runner (`node:test`), no extra dependencies.

```bash
npm test
```

This runs `node --test tests/`.

## Folder overview

- `index.html` — app shell (header, sidebar, main panels).
- `css/` — `base.css` (tokens/reset), `layout.css` (app shell grid), `panels.css` (controls/stats/pseudocode/explanation/compare).
- `js/main.js` — app entry point.
- `js/contract.md` — the step object contract every algorithm/renderer relies on. Read this first.
- `js/algorithms/` — one generator function per algorithm (`sorting/`, `searching/`, `graph/`), plus `index.js` registering them all.
- `js/engine/playback.js` — play/pause/step/reset/speed over a collected steps array.
- `js/renderers/` — renders step state visually (bars, cells, graph).
- `js/ui/` — controls, data input, stats/pseudocode/explanation panels, compare mode.
- `js/content/` — per-algorithm metadata (name, pseudocode, complexity, description).
- `tests/` — one test file per algorithm.
- `docs/` — [team-roles.md](docs/team-roles.md) (ownership table) and demo-script.md.

See [docs/team-roles.md](docs/team-roles.md) for who owns what.

## Contribution rules

- Only touch files you own (see [docs/team-roles.md](docs/team-roles.md) and `.github/CODEOWNERS`). If a change needs to cross into someone else's area, ask them first.
- Pull the latest `main` before starting work, and again before opening a PR.
- The step contract in `js/contract.md` is frozen after week 1 — changing it requires a team decision, since it affects every algorithm and renderer.
- Every PR must use the pull request template, including the checklist (works in browser, tests added/passing, only touched files you own, pulled latest main, reviewer assigned).
- Add/keep tests passing for any algorithm you touch (`npm test`).
