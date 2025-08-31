This is a Next.js AI demo: Text-to-Image with an API backend using OpenAI.

## Getting Started

1. Install dependencies

```bash
pnpm install
```

2. Set environment variables by creating `.env.local` (see below)

3. Run the dev server

```bash
pnpm dev
```

Open http://localhost:3000 in your browser.

## Environment Variables

Create `.env.local` with:

```
OPENAI_API_KEY=your_openai_api_key_here
```

## API

- POST `/api/generate` with JSON `{ "prompt": string, "size"?: "256x256" | "512x512" | "1024x1024" }`
- Returns `{ image: "data:image/png;base64,..." }`

## Notes

- Uses the `gpt-image-1` model via OpenAI SDK.
- Ensure `OPENAI_API_KEY` is set before calling the API.
