# Irrigating Intelligence B2B & AI Data APIs - Frequently Asked Questions (FAQ)

## 1. What endpoints are included in the Irrigating Intelligence Data & AI API suite?
12 fast, HTTP-first serverless REST endpoints: Australian ABN & Business Register Lookup (`/api/abn`), Australian Gov Tenders & Grants (`/api/tenders`), Greenhouse/Lever/Ashby Company Jobs (`/api/jobs`), Apple App Store Reviews & Sentiment (`/api/appstore-reviews`), Website Contact & Tech Stack Enricher (`/api/enrich`), URL & Docs to Clean RAG Markdown Chunker (`/api/markdown`), Domain RDAP/DNS & Email Deliverability Intel (`/api/domain-intel`), SEO Metadata & JSON-LD Extractor (`/api/seo-meta`), Australian Public Holidays & Business Days (`/api/au-holidays`), AI-Readiness `llms.txt` & AI-Bot `robots.txt` Auditor (`/api/ai-readiness`), RSS/Atom/Podcast to JSON (`/api/rss-to-json`), and SEC Form D Operating-Company Funding Signals (`/api/sec-form-d`).

## 2. How do I get an API key?
Subscribe directly on `https://irrigatingintelligence.com/apis#pricing` (Starter `$19/mo` for 10,000 calls, Pro `$49/mo` for 50,000 calls, Scale `$199/mo` for 300,000 calls) to receive an instant `kb_live_...` key on screen at `/welcome.html` that works across all 12 REST endpoints and the hosted MCP server. You can also subscribe via RapidAPI Hub (`https://rapidapi.com/user/JulianRoberts`), API.market (`https://api.market/store/kickybreaks/b2b-ai-data-suite`), or Zyla API Hub (`https://zylalabs.com/api-marketplace/other/kickybreaks+b2b+and+ai+data+api/15877`). For bulk batch runs, all 11 companion Actors are live on Apify Store (`https://apify.com/kickybreaks`).

## 3. Do these APIs use slow headless browsers or logged-in accounts?
No. Every endpoint is HTTP-first and collects only logged-out, genuinely public web data or official government and public records (ABR, AusTender, GrantConnect, SEC EDGAR, IANA RDAP, public ATS boards, Apple iTunes RSS).

## 4. What is the data freshness and caching behavior?
Responses are fetched live on demand from authoritative public sources with `Cache-Control: private, no-store` so every authenticated request returns fresh data without shared CDN caching.

## 5. How are errors and upstream timeouts handled?
All endpoints return structured JSON with clear HTTP status codes: `400` for missing/invalid parameters or disallowed private URLs, `401` for missing or invalid authentication, `422` when a target URL returns an HTTP error, and `424` when an external upstream source times out.

## 6. Can I use these APIs inside n8n, Make, or Zapier?
Yes. Six ready-to-import n8n workflow JSON templates are available free in our GitHub starter kit (`https://github.com/SgtClickClack/b2b-ai-data-apis-starter`).

## 7. Do you provide an MCP Server for Claude Desktop, Cursor, or Antigravity?
Yes. Connect directly to our hosted Streamable HTTP MCP endpoint at `https://irrigatingintelligence.com/api/mcp` with your `kb_live_...` key, or run the 1-command npm package via `npx -y kickybreaks-b2b-ai-data-mcp` (source also in `b2b-ai-data-apis-starter/mcp-server`).

## 8. Is there a Postman Collection or OpenAPI specification?
Yes. Our OpenAPI 3.0 spec is live at `https://irrigatingintelligence.com/openapi.json` and our public Postman Workspace is at `https://www.postman.com/julian-g-roberts-8522179/kickybreaks-b2b-ai-data-apis/overview`.

## 9. Do you store or retain customer query payloads?
No. All endpoints operate in a stateless, Zero Data Retention (ZDR) posture and do not persist customer request payloads to any database.

## 10. Can I request custom scrapers, private SLAs, or enterprise volume pricing?
Yes. Visit `https://irrigatingintelligence.com`, book a fixed-price sprint on Contra (`https://contra.com/julian_roberts_fvzgvg6y/work`), or email `julian.g.roberts@gmail.com`.
