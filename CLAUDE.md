# EE Games - Claude Guide

## Project Overview

Static site for EE Games. The home page promotes Multiplayer Trevor (in development for Steam); games are listed on `games.html`. Vanilla HTML, CSS and JS, generated with **Eleventy (11ty)**.

Avoid AI-generated art and assets. Use clearly labelled placeholders until real ones exist.

**Build:** `npm run build` → outputs to `docs/` (committed to the repo)
**Dev server:** `npm run dev` → `localhost:8080`

---

## Adding a Game

Add an entry to `src/_data/games.js`, then run `npm run build`.

```javascript
{
  slug: "my-game",              // becomes my-game.html
  title: "My Game",
  desc: "Short description for the games page",
  author: "EE Games",
  hidden: true,                 // optional: build the page but don't list it
  iframeUrl: "https://...",     // loaded when the player clicks Play
  about: ["One string per paragraph."],
  controls: [{ key: "CLICK", label: "What it does" }]
}
```

---

## File Map

| Path | Purpose |
|------|---------|
| `src/_data/games.js` | Game list |
| `src/_data/site.js` | Steam wishlist and form URLs (empty shows a placeholder) |
| `src/index.njk` | Home page (promo) |
| `src/games.njk` | Games page |
| `src/_includes/base.njk` | Shared header and footer for generated pages |
| `src/_includes/game-page.njk` | Game page layout |
| `site.css` | Shared styles |
| `nav.js` | Moves menu links into a "More" dropdown on narrow screens |
| `about.html` / `support.html` | Info pages, each with its own copy of the header and footer |
| `briannas-game-app.html` | Unlisted. Keep its URL working: printed QR codes and promo material link to the site |
| `privacy-policy.html` | Unlisted. The App Store and Google Play link to it; keep its URL |
