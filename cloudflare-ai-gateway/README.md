# Shared free AI demo gateway

This isolated Cloudflare Worker connects Innovator, HomzDoctor, and Genopedia to the account's Cloudflare Workers AI binding. It uses `@cf/meta/llama-3.3-70b-instruct-fp8-fast`, which was selected after a live account test returned a complete response. The public API is OpenAI-chat-completions shaped, but clients should send `project`, `input`, and `consent: true`.

## Limits and privacy

- Hard cap: 12 successful inferences per UTC day across all three apps; at most 8 per app and 3 per IP per minute. The small cap protects the account's shared free Workers AI allocation.
- Inputs are capped at 1,200 characters and outputs at 320 tokens. No prompt or response is logged by this Worker. Only daily counters and a short-lived keyed HMAC of the connecting IP are stored in a SQLite Durable Object.
- The browser sends data only after the app's explicit consent checkbox. Never send confidential invention details, patient information, real health notes, raw DNA/RNA sequences, or FASTA headers.
- HomzDoctor produces organizational research text only. It does not diagnose, triage, prescribe, or provide treatment. Genopedia sends derived quality metrics only. Innovator output is an unverified research proposal, not evidence of novelty, safety, or feasibility.
- Cloudflare free allocations and model availability can change. This service uses the authenticated Cloudflare account; there is no provider token to expose in browser code. Do not route requests through another provider without reviewing its terms, retention, and billing.

## Deployment

Deploy this directory with Wrangler using the account that owns the `minagayid.workers.dev` subdomain. Set a random, private `IP_HASH_SALT` Worker secret (at least 32 characters) before enabling the workers.dev route. Do not place that secret in GitHub, browser code, or Vercel variables. The Worker uses the account's `AI` binding and creates the SQLite `DailyBudget` class through the v1 migration.

Endpoint: `https://project-ai-gateway.minagayid.workers.dev/v1/chat/completions`

## Innovator disclosure API

Send `POST /api/disclosure?provider=cloudflare` to Innovator with JSON such as `{"notes":"A synthetic design brief","cloudflareConsent":true}` after the caller explicitly opts in to Cloudflare. This selects the free Cloudflare gateway regardless of the deployment's configured provider preference. The Vercel container uses Node for the outbound connection. Send one provider choice per request.

Check `provenance.provider` and `mode` in the response. `cloudflare-free-live` confirms a model produced the draft. `demo-fallback` indicates the request returned a deterministic scaffold because the gateway could not supply a draft.
