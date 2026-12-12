# Shared AI gateway

The source snapshot matches the active Cloudflare module e1569588-538e-4444-9447-b5d1cb371051 on 12 December 2026. The SHA-256 of worker.mjs is 35275f33959aaed53a57c9b77363a2cf54b8c664399c094652b1b7b82ab7aab3. This directory is independent of the Vercel release.

Run `node --test cloudflare-ai-gateway/worker.test.mjs` from the repository root. Tests use synthetic requests and mocked providers. Check the active version again before a future Worker release. Preserve the existing Durable Object identity and deployment settings. The Wrangler file describes local bindings only. Keep AI, DAILY_BUDGET, IP_HASH_SALT, GROQ_FREE_FALLBACK and GROQ_API_KEY in Cloudflare. Never commit credential values. The historical #25 patch lacks live routes.

Browser visits to /health return liveness only. Allowed clients can use /v1/models and /v1/chat/completions. The translator uses /translate, /translate.js and /v1/translate. The public ProCAD and DentaLoop explanations accept fixed identifiers only. Use fictional notes, public prompts or synthetic aggregate metrics. Do not send patient data, private inventions or raw sequences.

The primary model is Granite 4.0 H Micro on Workers AI. Translations use M2M100. GPT-OSS-20B via Groq requires the feature flag, a server secret, a supported project, separate request consent and eligible primary failure. The shared budget reserves up to 12 units per UTC day, 8 per project except 2 for ProCAD and 3 per IP per minute. Additional translation targets can consume extra units. A reservation is consumed even if inference fails.
