# NexusBuy AI

NexusBuy AI is a local-first commerce analysis workspace for comparing products across price, stock, margin and review quality. The app uses a React dashboard, an Express API and a Gemini-backed analysis layer.

## Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Model provider: Google Gemini API
- Data source: in-memory commerce catalog for hackathon demo flows

## Local Setup

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Set the local Gemini key in `.env`:

```text
VITE_GEMINI_API_KEY=your_local_key
```

The key is read by the backend through `process.env.VITE_GEMINI_API_KEY`. The frontend calls `/api/analysis` and never receives the raw key.

## Scripts

```powershell
npm run dev          # client and API together
npm run dev:client   # Vite client only
npm run dev:server   # Express API only
npm run build        # production client build
npm start            # run Express API
```

## Project Layout

```text
src/
  components/        # dashboard and chat UI
  hooks/             # client state orchestration
  services/          # browser-side API clients
  styles/            # Tailwind entrypoint
  utils/             # UI data and format helpers

server/src/
  controllers/       # HTTP request handlers
  data/              # demo commerce catalog
  middleware/        # API error handling
  routes/            # Express route modules
  services/          # analysis agent, Gemini client, review scoring
  utils/             # shared backend helpers
```

## Analysis Flow

1. The chat panel sends the user request to `POST /api/analysis`.
2. The agent finds relevant products from the mock catalog.
3. Product metrics are calculated from price, stock, margin and competitor data.
4. Review signals are classified as useful or noisy with sentiment scoring.
5. Gemini receives compact product context and returns a decision-focused answer.
6. If Gemini is unavailable, the API returns a deterministic local analysis so the demo remains usable.

## Security Notes

- `.env` and `.env.*` are ignored by Git.
- `.env.example` contains placeholders only.
- API keys are not stored in source files.
- Gemini requests use the `x-goog-api-key` header from backend environment state.
- Build output, dependency folders and local caches are excluded from commits.

## API

```http
POST /api/analysis
Content-Type: application/json

{
  "message": "kulaklık kategorisinde marjı en yüksek ürünü karşılaştır"
}
```

Response fields:

- `answer`: analyst response shown in chat
- `products`: ranked product analysis results
- `actions`: recommended operational actions
- `meta`: provider and fallback status
