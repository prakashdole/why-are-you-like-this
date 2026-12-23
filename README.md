# WHY ARE YOU LIKE THIS?

"Making simple things unnecessarily complicated since 2026."

A rage-bait comedy website: it looks like a premium SaaS product, and every interaction is a ridiculous UX decision. Every joke is harmless and reversible. It collects nothing, and makes no network calls beyond its own dev server.

## Run it

Needs Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5173. For a production build: `npm run build`, then `npm run preview` (http://127.0.0.1:4173).

The loading screen plays a short [HUSS HUSS HUSS Phonk clip](https://www.myinstants.com/en/instant/huss-huss-huss-phonk-96368/) when autoplay is available. If your browser blocks it, select **Play music** on the loading screen. Site sound effects are off by default and can be enabled with the speaker button in the top bar.

## What is inside

- Loading screen with the "HUSS HUSS HUSS" assistant, and a "Skip intro" button that plays an intro anyway.
- Hero with a CLICK ME button that dodges the mouse until it gets tired.
- The Impossible Login, Settings From Hell (plus Brainrot Settings), and a feedback form whose submit button says "Make It Worse".
- An honest cookie banner, a Washington vs Ezhuthachan identity check, and a premium plan that sells nothing.
- 16 easter eggs. The "Secrets" counter in the top bar opens the Task Manager, which lists hints for all of them.
- "Replay" (top bar or footer) resets everything and starts again from the loading screen.

## Stack

React 19, Vite 8, Tailwind CSS 4, Framer Motion, lucide-react. Fonts are bundled from npm (Bricolage Grotesque, Caveat, Comic Neue), so the site runs offline. Illustrations are inline SVG, the loading music is a bundled MP3, and site sound effects are generated with Web Audio.

## Where things live

- `src/lib/chaos.jsx`: the shared store (settings, notifications, reactions, easter eggs, page routes, reset).
- `src/lib/config.js`: section ids, languages, default settings, the easter-egg list.
- `src/components/ui.jsx`: the shared cartoon building blocks (buttons, cards, modals, tooltips, sliders).
- `src/sections/`: the page sections. `src/pages/`: About, Contact and the Forbidden Tab.
- `src/components/memes/` and `src/components/overlays/`: the penguin, the 67s, reaction cards and the grin.
