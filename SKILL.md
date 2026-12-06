---
name: irrigating-intelligence-data-apis
description: Integrates Irrigating Intelligence B2B, Australian Government (ABN, AusTender, Grants, Public Holidays), SEC Form D, and AI/RAG Data APIs into TypeScript, Python, n8n, or MCP workflows using a direct API key, RapidAPI, API.market, Zyla API Hub, or Apify Store.
---

# Irrigating Intelligence B2B & AI Data APIs - Customer Integration Skill

## Quick Integration (Direct API Key - REST & Hosted MCP)

1. Subscribe at `https://irrigatingintelligence.com/apis#pricing` (Starter `$19/mo`, Pro `$49/mo`, Scale `$199/mo`) and copy your `kb_live_...` key from `/welcome.html`.
2. Call any REST endpoint directly with `X-API-Key: kb_live_...` (or `Authorization: Bearer kb_live_...`):

```bash
curl -H "X-API-Key: $IRRIGATING_API_KEY" \
  "https://irrigatingintelligence.com/api/abn?query=Atlassian"
```

3. Or connect any MCP client to our hosted Streamable HTTP endpoint `https://irrigatingintelligence.com/api/mcp` with `Authorization: Bearer kb_live_...`, or run the local npm server:

```bash
npx -y kickybreaks-b2b-ai-data-mcp
```

## Quick Integration (RapidAPI)

1. Subscribe to a free tier at `https://rapidapi.com/user/JulianRoberts` (or `https://api.market/store/kickybreaks/b2b-ai-data-suite` / `https://zylalabs.com/api-marketplace/other/kickybreaks+b2b+and+ai+data+api/15877`).
2. Store your key in `RAPIDAPI_KEY`.
3. Call any endpoint with `x-rapidapi-key` and `x-rapidapi-host`.

## Verified Smoke Test (TypeScript / Node 18+)

```ts
const res = await fetch(
  'https://irrigatingintelligence.com/api/abn?query=Atlassian',
  {
    headers: {
      'X-API-Key': process.env.IRRIGATING_API_KEY!,
    },
  }
);
console.log(await res.json());
```

## Available Endpoints
- `GET /api/abn?query=Atlassian` (Australian Business Register ABN/ACN/GST lookup)
- `GET /api/tenders?q=cyber&limit=10` (AusTender & GrantConnect federal opportunities)
- `GET /api/jobs?ats=ashby&slug=linear&limit=10` (Greenhouse, Lever & Ashby open jobs)
- `GET /api/enrich?url=https://linear.app` (Emails including Cloudflare decode, phones, 50+ tech stack)
- `GET /api/markdown?url=https://docs.stripe.com/api&chunkSize=2000` (Clean RAG Markdown chunks)
- `GET /api/domain-intel?domain=stripe.com` (MX provider, SPF, DMARC, disposable check, RDAP age)
- `GET /api/ai-readiness?url=https://stripe.com` (llms.txt, sitemap, 12 AI crawler robots.txt audit)
- `GET /api/seo-meta?url=https://stripe.com` (Meta tags, OpenGraph, Twitter Cards, Schema JSON-LD)
- `GET /api/au-holidays?year=2026&state=QLD` (Australian public holidays & business days)
- `GET /api/appstore-reviews?q=Notion&country=us` (Apple App Store reviews & sentiment)
- `GET /api/rss-to-json?url=https://github.blog/feed/&limit=10` (RSS/Atom/Podcast to clean JSON)
- `GET /api/sec-form-d?limit=10` (Official US SEC EDGAR Form D operating-company funding signals)

## Resources
- API Catalog & Direct Pricing: `https://irrigatingintelligence.com/apis`
- Interactive Sandbox: `https://rapidapi-data-suite.vercel.app`
- Hosted Streamable HTTP MCP: `https://irrigatingintelligence.com/api/mcp`
- OpenAPI 3.0 Spec: `https://irrigatingintelligence.com/openapi.json`
- MCP Server & 6 n8n Workflows: `https://github.com/SgtClickClack/b2b-ai-data-apis-starter`
- Batch Apify Actors (11 Published): `https://apify.com/kickybreaks`
