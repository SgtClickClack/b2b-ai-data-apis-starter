---
name: kickybreaks-data-apis
description: Integrates KickyBreaks B2B, Australian Government (ABN, AusTender, Grants, Public Holidays), and AI/RAG Data APIs into TypeScript, Python, n8n, or MCP workflows using RapidAPI, API.market, Zyla API Hub, or Apify Store.
---

# KickyBreaks B2B & AI Data APIs - Customer Integration Skill

## Quick Integration (RapidAPI)

1. Subscribe to a free tier at `https://rapidapi.com/user/JulianRoberts` (or `https://api.market/store/kickybreaks/b2b-ai-data-suite` / `https://zylalabs.com/api-marketplace/other/kickybreaks+b2b+and+ai+data+api/15877`).
2. Store your key in `RAPIDAPI_KEY`.
3. Call any endpoint with `x-rapidapi-key` and `x-rapidapi-host`.

## Verified Smoke Test (TypeScript / Node 18+)

```ts
const res = await fetch(
  'https://australian-abn-business-register-lookup.p.rapidapi.com/api/abn?query=Atlassian&limit=3',
  {
    headers: {
      'x-rapidapi-key': process.env.RAPIDAPI_KEY!,
      'x-rapidapi-host': 'australian-abn-business-register-lookup.p.rapidapi.com',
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

## Resources
- OpenAPI 3.0 Spec: `https://rapidapi-data-suite.vercel.app/openapi.json`
- MCP Server & 6 n8n Workflows: `https://github.com/SgtClickClack/b2b-ai-data-apis-starter`
- Batch Apify Actors (10 Listed): `https://apify.com/kickybreaks`
