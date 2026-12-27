# Irrigating Intelligence B2B & AI Data APIs Starter Kit

[![M8ven Score](https://m8ven.ai/badge/mcp/sgtclickclack-b2b-ai-data-apis-starter-myxuad?v=e0f49cca89cef1e5c523618bf382c721)](https://m8ven.ai/mcp/sgtclickclack-b2b-ai-data-apis-starter-myxuad?s=readme)
[![Irrigating Intelligence B2B & AI Data APIs MCP server](https://mcprush.com/badge/irrigating-intelligence-b2b-ai-data-apis-mcp/card.svg)](https://mcprush.com/to/irrigating-intelligence-b2b-ai-data-apis-mcp?ref=badge)

Ready-to-use TypeScript & Python SDKs, cURL, Hosted MCP, **Clay templates**, and **n8n workflow JSON** templates for 15 fast, HTTP-first B2B, Australian KYB & Government, SEC EDGAR, openFDA 510(k), and AI/RAG data APIs built by **[Irrigating Intelligence](https://irrigatingintelligence.com/apis)**.

Subscribe directly (or grab a **free sandbox key with 250 calls a month** (no card, no expiry)) for instant API key access across all 15 REST endpoints, the hosted MCP server (`https://irrigatingintelligence.com/api/mcp`), the self-serve Developer Portal (`https://irrigatingintelligence.com/dashboard`), or test via RapidAPI Hub, [API.market](https://api.market/store/kickybreaks/b2b-ai-data-suite), [Zyla API Hub](https://zylalabs.com/api-marketplace/other/kickybreaks+b2b+and+ai+data+api/15877), [Postman Public Network](https://www.postman.com/julian-g-roberts-8522179/kickybreaks-b2b-ai-data-apis/overview), and [Apify Store (11 Actors)](https://apify.com/kickybreaks) without managing headless browsers or proxies.

## Subscribe Direct (REST + Hosted MCP + Developer Portal)

One API key works across all 15 REST endpoints (`https://irrigatingintelligence.com/api/*`), the 16-tool hosted Streamable HTTP MCP server (`https://irrigatingintelligence.com/api/mcp`), the self-serve Developer Portal, Bulk CSV Runner, and Scheduled Monitors & Webhooks:
- **Catalog & 250 Free Calls a Month (No Card):** https://irrigatingintelligence.com/apis#free-key
- **Developer Portal, Playground & Bulk CSV:** https://irrigatingintelligence.com/dashboard
- **Live 30-Day API Status & Uptime:** https://irrigatingintelligence.com/status
- **Starter Credit Pack ($5 one-time, 2,500 calls):** https://buy.stripe.com/14AfZgbupeLber31GO24006
- **Starter ($19/mo, 10,000 calls):** https://buy.stripe.com/28E9ASfKFauV4Qtbho24000
- **Pro ($49/mo, 50,000 calls):** https://buy.stripe.com/00w14m2XT7iJ2Ilbho24001
- **Scale ($199/mo, 300,000 calls):** https://buy.stripe.com/eVqfZgcyteLb2IlgBI24002
- **One-Command Local MCP Server:** `npx -y kickybreaks-b2b-ai-data-mcp`
- **Verified-Ready n8n Community Node:** [`n8n-nodes-irrigating-intelligence`](https://github.com/SgtClickClack/n8n-nodes-irrigating-intelligence)

---

## Live APIs & Actors Included (15 REST + 16 MCP Tools)

| Tool | What It Extracts | RapidAPI (REST) | Apify Store (Batch / MCP) |
|---|---|---|---|
| **Australian ABN & Business Register Lookup** | Official ABR status, GST registration, entity type, ACN/ASIC, state/postcode, business names | [Try Free](https://rapidapi.com/JulianRoberts/api/australian-abn-business-register-lookup) | [Run Actor](https://apify.com/kickybreaks/au-abn-business-lookup) |
| **Australian Gov Tenders & Grants Monitor** | Open AusTender ATMs & GrantConnect federal grants filtered by keyword or agency | [Try Free](https://rapidapi.com/JulianRoberts/api/australian-gov-tenders-grants-api) | [Run Actor](https://apify.com/kickybreaks/au-gov-tenders-grants-monitor) |
| **Greenhouse, Lever & Ashby Company Jobs** | Unified JSON open roles across all 3 official ATS APIs for hiring-intent & recruiting | [Try Free](https://rapidapi.com/JulianRoberts/api/greenhouse-lever-ashby-company-jobs-api) | [Run Actor](https://apify.com/kickybreaks/multi-ats-company-jobs-scraper) |
| **Website Contact & Tech Stack Enricher** | Verified emails (including Cloudflare `data-cfemail` XOR decode), phones, socials, 50+ tech stack | [Try Free](https://rapidapi.com/JulianRoberts/api/website-contact-cloudflare-email-tech-stack-enricher-api) | [Run Actor](https://apify.com/kickybreaks/website-contact-tech-ai-enricher) |
| **URL & Docs to Clean RAG Markdown Chunker** | Boilerplate-free Markdown + heading-aware, token-counted RAG chunks for Pinecone/pgvector | [Try Free](https://rapidapi.com/JulianRoberts/api/url-docs-to-clean-rag-markdown-chunker-api) | [Run Actor](https://apify.com/kickybreaks/docs-to-rag-markdown-chunker) |
| **Domain RDAP, DNS & Email Deliverability Intel** | Registrar, domain age, MX/email provider detection, SPF/DMARC policies, disposable flags | [Try Free](https://rapidapi.com/JulianRoberts/api/domain-rdap-dns-email-deliverability-intel-api) | [Run Actor](https://apify.com/kickybreaks/domain-rdap-dns-email-intel) |
| **AI-Readiness, `llms.txt` & AI-Bot Auditor** | Checks `/llms.txt`, `/sitemap.xml`, and `robots.txt` rules for 12 AI crawlers (GPTBot, ClaudeBot, PerplexityBot) | [Try Free](https://rapidapi.com/JulianRoberts/api/ai-readiness-llms-txt-ai-bot-robots-txt-auditor-api) | [Run Actor](https://apify.com/kickybreaks/ai-readiness-llms-txt-auditor) |
| **Australian Public Holidays & Business Days** | National + all 8 state/territory calendars & working-day calculator | [Try Free](https://rapidapi.com/JulianRoberts/api/australian-public-holidays-business-days-api) | - |
| **SEO Metadata, OpenGraph & JSON-LD Extractor** | OpenGraph/Twitter cards, Schema.org JSON-LD, headings outline, alt-text audit | [Try Free](https://rapidapi.com/JulianRoberts/api/seo-metadata-opengraph-json-ld-extractor-api) | [Run Actor](https://apify.com/kickybreaks/seo-meta-opengraph-jsonld-extractor) |
| **Apple App Store Reviews & Sentiment** | Official iTunes JSON/RSS reviews with automatic bug, pricing, and feature-request tags | [Try Free](https://rapidapi.com/JulianRoberts/api/apple-app-store-reviews-sentiment-api) | [Run Actor](https://apify.com/kickybreaks/apple-app-store-reviews-intel) |
| **RSS, Atom & Podcast Feed to Clean JSON** | Clean normalized JSON with HTML stripped, ISO dates, and podcast media URLs | [Try Free](https://rapidapi.com/JulianRoberts/api/rss-atom-podcast-feed-to-clean-json-api) | [Run Actor](https://apify.com/kickybreaks/rss-atom-podcast-feed-extractor) |
| **SEC Form D Operating-Company Funding Signals** | Official US SEC EDGAR Form D private funding filings with investment funds, LPs, SPVs, and D/A amendments stripped out | [Try Free](https://rapidapi.com/JulianRoberts/api/sec-form-d-operating-company-funding-signals-api) | [Run Actor](https://apify.com/kickybreaks/sec-form-d-funding-signals) |
| **Unified Australian KYB & Compliance (`/api/au-kyb`)** | ATO Modulus-89 ABN checksum + live ABR GST + data.gov.au CKAN ASIC/ACNC + AusTender in one call | [API Guide](https://irrigatingintelligence.com/apis/australian-kyb-compliance) | - |
| **SEC EDGAR Corporate Signals (`/api/sec-signals`)** | Form 8-K corporate events, S-1/F-1 IPO pipeline filings, and Form 4/144 insider transactions | [API Guide](https://irrigatingintelligence.com/apis/sec-edgar-corporate-signals) | - |
| **openFDA 510(k) MedTech Signals (`/api/fda-signals`)** | Official US FDA 510(k) medical device clearances and recall enforcement reports | [API Guide](https://irrigatingintelligence.com/apis/openfda-510k-medtech-signals) | - |

---

## Official Zero-Dependency SDKs (`sdks/`)

- **TypeScript / Node.js (`sdks/typescript`):** `IrrigatingClient` with full types across all 15 endpoints, zero dependencies.
- **Python (`sdks/python`):** `IrrigatingClient` built purely on Python 3.9+ stdlib (`urllib`), zero dependencies.

---

## Quick Start (TypeScript / Node.js)

```ts
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;

// Example 1: Look up an Australian ABN (Atlassian Pty Ltd)
const abnRes = await fetch(
  'https://australian-abn-business-register-lookup.p.rapidapi.com/api/abn?abn=53102443916',
  {
    headers: {
      'x-rapidapi-key': RAPIDAPI_KEY,
      'x-rapidapi-host': 'australian-abn-business-register-lookup.p.rapidapi.com',
    },
  }
);
console.log(await abnRes.json());

// Example 2: Pull open engineering roles from Linear (Ashby ATS)
const jobsRes = await fetch(
  'https://greenhouse-lever-ashby-company-jobs-api.p.rapidapi.com/api/jobs?ats=ashby&slug=linear&limit=10',
  {
    headers: {
      'x-rapidapi-key': RAPIDAPI_KEY,
      'x-rapidapi-host': 'greenhouse-lever-ashby-company-jobs-api.p.rapidapi.com',
    },
  }
);
console.log(await jobsRes.json());
```

## Quick Start (Python)

```python
import os, requests

key = os.environ["RAPIDAPI_KEY"]

# Convert any documentation page into RAG-ready Markdown chunks
r = requests.get(
    "https://url-docs-to-clean-rag-markdown-chunker-api.p.rapidapi.com/api/markdown",
    params={"url": "https://fastapi.tiangolo.com/tutorial/first-steps/", "chunkSize": 2000},
    headers={
        "x-rapidapi-key": key,
        "x-rapidapi-host": "url-docs-to-clean-rag-markdown-chunker-api.p.rapidapi.com",
    },
)
data = r.json()
print(f"Chunked into {data['chunkCount']} chunks (~{data['estimatedTotalTokens']} tokens)")
```

---

## MCP Server (Claude Desktop, Cursor, Windsurf, Antigravity)

Run our lightweight MCP server locally to give any AI agent direct tool access to Australian ABN Lookup, AusTender & Grants, Website Contact Enrichment, Domain Deliverability Intel, AI-Readiness (`llms.txt`) Audits, and RAG Markdown Chunking:

```bash
cd mcp-server && npm install
```

Add to your MCP config (`claude_desktop_config.json` or `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "irrigating-intelligence-data-apis": {
      "command": "node",
      "args": ["/absolute/path/to/b2b-ai-data-apis-starter/mcp-server/server.mjs"],
      "env": {
        "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

---

## Ready-to-Import n8n Workflows

See the `/n8n` folder for 6 importable workflow JSON templates:
- `n8n/au-abn-enrichment-workflow.json` - Enrich Australian company names/ABNs with GST & ACN status
- `n8n/austender-daily-alerts-workflow.json` - Scheduled daily AusTender & GrantConnect keyword monitor
- `n8n/multi-ats-hiring-intent-workflow.json` - Track target accounts hiring on Greenhouse, Lever, or Ashby
- `n8n/ai-readiness-geo-audit-workflow.json` - Bulk-audit prospect websites for `/llms.txt` and 12 AI crawlers
- `n8n/domain-email-deliverability-hygiene-workflow.json` - Verify lead emails for MX provider, SPF/DMARC, and domain age
- `n8n/docs-to-rag-markdown-chunker-workflow.json` - Convert documentation URLs into clean, token-counted RAG chunks

---

## Custom Scrapers, Private Endpoints & n8n / MCP Engineering

Built and maintained by **Julian Gilbert-Roberts** ([Irrigating Intelligence](https://irrigatingintelligence.com), Senior AI & Full-Stack Systems Engineer, QLD Australia).
Need a bespoke data pipeline, private API integration, or custom MCP server?
- **Website, Docs & Developer Portal:** https://irrigatingintelligence.com/apis | https://irrigatingintelligence.com/dashboard | https://irrigatingintelligence.com/status
- **Book Fixed-Price Sprints (Contra):** https://contra.com/julian_roberts_fvzgvg6y/services
- **LinkedIn:** https://www.linkedin.com/in/julian-g-roberts
