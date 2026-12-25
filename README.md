# Rupesh Bhagwan Ishi — Portfolio in Free Fall

The personal portfolio of **Rupesh Bhagwan Ishi**, AI Web Developer & Digital Architect.

Scroll from **3,800 m** down through the sky to **0 m**: the sky changes from stratosphere blue to sunset haze, a hand-drawn SVG character free-falls beside you, deploys a parachute around 1,400 m, and lands on a solid strip of ground with a playable canvas endless runner.

## What's inside

- Pure HTML5, CSS3 and vanilla JavaScript — no framework, no bundler, no backend.
- `index.html` — all content, semantic sections and inline metadata.
- `css/` — `base.css` (tokens, intro, sky, HUD), `sections.css`, `actor.css`, `responsive.css`.
- `js/` — `data.js` (config), `covers.js` (inline SVG project covers), `sky.js` (procedural clouds), `actor.js` (character SVG), `game.js` (canvas runner), `main.js` (scroll engine).
- Sections: Hero (3,800 m) → About (3,000 m) → Work (2,000 m) → Experience & Skills (1,000 m) → Contact & Ground (0 m).
- Ground zone: contact details, copy-email button, the mini-game **Jump** (best score stored in `localStorage`), and the footer.

## Run locally

No install step required. Either:

```bash
python3 -m http.server 8080
```

or

```bash
npm start
```

Then open <http://localhost:8080>.

## Build / deploy

`npm run build` copies the static files into `dist/` (see `scripts/build.mjs`). The GitHub Actions workflow in `.github/workflows/deploy.yml` runs that build and publishes `dist/` to GitHub Pages on every push to `main`.

## License

Personal portfolio content and résumé © Rupesh Bhagwan Ishi. Code is free to learn from; please don't republish the personal content as your own.
