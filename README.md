# TAMM Real Estate: concept website with a live AI assistant

Concept by Mustafa · [web247iq.com](https://web247iq.com/). Not the official TAMM website.

- **Website:** `docs/` (bilingual Arabic / English). Live at https://digitalagentk.github.io/tamm-real-estate/
- **Proposal:** `docs/proposal.pdf`
- **AI server:** `server.js`. Text chat and live voice calls through Gemini. The API key stays on the server; the browser only gets one-use voice tokens that expire in minutes.

## Set up the AI (Railway, about 5 minutes)

1. railway.com → **New Project** → **Deploy from GitHub repo** → pick `tamm-real-estate`.
2. Open the new service → **Variables** → add:
   - `GEMINI_API_KEY` = your Gemini key (required)
   - `LOG_KEY` = any password you choose (optional, to read what visitors asked)
3. **Settings → Networking → Generate Domain**. Set it to `tamm-real-estate-production.up.railway.app`
   (that is the address `docs/config.js` points to; if you use another one, change it there).
4. Check: open `https://<your-domain>/healthz`. It should say `"ai": true`.

The GitHub Pages site now talks to this server. The Railway address also serves the full website itself.

## Other settings (optional)

| Variable | Default | What it does |
|---|---|---|
| `ALLOWED_ORIGINS` | `https://digitalagentk.github.io` | Sites allowed to call the API |
| `DAILY_CHATS` / `DAILY_CALLS` | `1500` / `120` | Daily safety caps |
| `GEMINI_MODELS` / `GEMINI_LIVE_MODELS` | see `server.js` | Models tried in order |
| `GEMINI_VOICE` | `Orus` | Voice of the assistant |

## See what visitors asked

`https://<your-domain>/api/log?key=<LOG_KEY>`

## Run locally

```bash
npm install
GEMINI_API_KEY=your-key npm start
```

Then open http://localhost:3000
