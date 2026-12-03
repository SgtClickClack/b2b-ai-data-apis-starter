# KickyBreaks B2B & AI Data APIs - Frequently Asked Questions (FAQ)

## 1. What endpoints are included in the KickyBreaks Data & AI API suite?
11 fast, HTTP-first serverless REST endpoints: Australian ABN & Business Register Lookup (`/api/abn`), Australian Gov Tenders & Grants (`/api/tenders`), Greenhouse/Lever/Ashby Company Jobs (`/api/jobs`), Apple App Store Reviews & Sentiment (`/api/appstore-reviews`), Website Contact & Tech Stack Enricher (`/api/enrich`), URL & Docs to Clean RAG Markdown Chunker (`/api/markdown`), Domain RDAP/DNS & Email Deliverability Intel (`/api/domain-intel`), SEO Metadata & JSON-LD Extractor (`/api/seo-meta`), Australian Public Holidays & Business Days (`/api/au-holidays`), AI-Readiness `llms.txt` & AI-Bot `robots.txt` Auditor (`/api/ai-readiness`), and RSS/Atom/Podcast to JSON (`/api/rss-to-json`).

## 2. How do I get an API key?
You can get a free-tier API key instantly on RapidAPI Hub (`https://rapidapi.com/user/JulianRoberts`), API.market (`https://api.market/store/kickybreaks/b2b-ai-data-suite`), or Zyla API Hub (`https://zylalabs.com/api-marketplace/other/kickybreaks+b2b+and+ai+data+api/15877`). For bulk batch runs, all 10 companion Actors are live on Apify Store (`https://apify.com/kickybreaks`).

## 3. Do these APIs use slow headless browsers or logged-in accounts?
No. Every endpoint is HTTP-first and collects only logged-out, genuinely public web data or official government and public records (ABR, AusTender, GrantConnect, IANA RDAP, public ATS boards, Apple iTunes RSS).

## 4. What is the data freshness and caching behavior?
Responses are fetched live from authoritative public sources and cached at the CDN edge (`public, s-maxage` from 10 to 60 minutes depending on endpoint) so repeat queries return in under 150ms.

## 5. How are errors and upstream timeouts handled?
All endpoints return structured JSON with clear HTTP status codes: `400` for missing/invalid parameters or disallowed private URLs, `401` for missing marketplace authentication, `422` when a target URL returns an HTTP error, and `424` when an external upstream source times out.

## 6. Can I use these APIs inside n8n, Make, or Zapier?
Yes. Six ready-to-import n8n workflow JSON templates are available free in our GitHub starter kit (`https://github.com/SgtClickClack/b2b-ai-data-apis-starter`).

## 7. Do you provide an MCP Server for Claude Desktop, Cursor, or Antigravity?
Yes. Our open-source MCP Server in `b2b-ai-data-apis-starter/mcp-server` exposes our core tools directly to AI agents using your RapidAPI key.

## 8. Is there a Postman Collection or OpenAPI specification?
Yes. Our OpenAPI 3.0 spec is live at `https://rapidapi-data-suite.vercel.app/openapi.json` and our public Postman Workspace is at `https://www.postman.com/julian-g-roberts-8522179/kickybreaks-b2b-ai-data-apis/overview`.

## 9. Do you store or retain customer query payloads?
No. All endpoints operate in a stateless, Zero Data Retention (ZDR) posture and do not persist customer request payloads to any database.

## 10. Can I request custom scrapers, private SLAs, or enterprise volume pricing?
Yes. Book a fixed-price engineering sprint on Contra (`https://contra.com/julian_roberts_fvzgvg6y/work`) or email `julian.g.roberts@gmail.com`.
