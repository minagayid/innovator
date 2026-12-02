# Research server release

The Vercel container handles only GET /api/research and GET /api/scholar in the Node HTTP ingress. Its other routes and storage bindings are unchanged. Cloudflare-native deployments still use the same framework-neutral search handler through the application routes. A provider outage is distinct from a successful empty search or a DOI not found; partial provider failure is reported alongside the results.

The browser does not contact a new relay. Search query terms are sent to the corresponding public bibliographic indexes by the service, never with browser cookies, session authorization or project contents. Do not enter confidential invention text into the public-index search fields. This release does not add durable project storage.

After staging, run `node scripts/production-research-check.mjs https://YOUR-DEPLOYMENT` to assert health, supported citation results, exact DOI and input validation without a browser. Confirm the production UI after the same gate succeeds on the canonical hostname. Do not promote or claim a durable account workflow on the basis of this search test.
