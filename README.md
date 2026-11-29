# NiyoGuard

## Project layout
- `public/`: the website (index.html, style.css, script.js, chat.js, images, videos). On Vercel this folder is served by the CDN.
- `server.js`: serves `public/` locally and provides the `/api` endpoints (on Vercel it runs as a function).

## Run the website
1. Install Node.js 18+.
2. `node server.js`, then open http://localhost:3000

## Chatbot (Bisaya only)
Farmers type their own question. There are two modes:

- **AI mode**: copy `.env.example` to `.env`, set `ANTHROPIC_API_KEY`, and run `node server.js`. Questions go to `/api/chat`; the AI always answers in Bisaya and uses the two ATI Caraga IPM training articles (the `TRAINING ARTICLES` block in `server.js`). The key stays on the server.
- **Offline mode** (no key, or `public/index.html` opened directly as a file): the bot answers from short Bisaya notes in the `QA` list in `public/chat.js`, picked by keywords (`k`).

To add knowledge: put facts in `TRAINING ARTICLES` (AI mode) and/or add a `QA` entry with keywords (offline mode). The three suggestion buttons are in `SUGGEST` in `public/chat.js`.

## Page sections (public/index.html)
Hero → Problem & Solution → scroll scene → About → Product Features → How It Works (expanding panels) → Product showcase → Benefits → Order → Footer.

- **Status tags**: `<span class="tag">Device design</span>` for parts of the device design, `<span class="tag plan">Planned</span>` for features that are not available yet (currently AI-assisted monitoring). Update these when a feature's status changes.
- **Product hotspots**: the numbered buttons in `#hots` are positioned with `--x` / `--y` percentages over `NiyoGuarddevice.jpg`. If the image changes, adjust those values.
- **Contact details** (email and phone) come from `ORDER_EMAIL` / `ORDER_PHONE` in `public/script.js`. They are used by the order form and shown in the footer. The order form opens the visitor's own email or SMS app; nothing is sent by the server.
