# kickybreaks-b2b-ai-data-mcp

[![Irrigating Intelligence B2B & AI Data APIs MCP server](https://mcprush.com/badge/irrigating-intelligence-b2b-ai-data-apis-mcp/card.svg)](https://mcprush.com/to/irrigating-intelligence-b2b-ai-data-apis-mcp?ref=badge)

One-command **Model Context Protocol (MCP)** server with **16 tools** giving AI agents (Claude Desktop, Cursor, Windsurf, Antigravity) direct access to **Irrigating Intelligence B2B, Australian KYB & Government, SEC EDGAR, openFDA 510(k), and AI/RAG Data APIs**:

- `check_api_health`: Free live API status, endpoint catalog, and latency check (no API key required)
- `lookup_australian_abn`: Official Australian Business Register (ABR) ABN/ACN/GST lookup
- `lookup_australian_kyb`: Unified AU KYB bundle (Modulus-89 + ABR + ASIC Companies/Business Names + ACNC Charities + AusTender)
- `search_au_gov_tenders`: Live Australian Federal Government AusTender & GrantConnect search
- `search_sec_form_d_funding`: Official US SEC EDGAR Form D operating-company funding signals
- `search_sec_corporate_signals`: Official SEC EDGAR Form 8-K, S-1/F-1 IPO, and Form 4/144 insider signals
- `search_fda_device_signals`: Official openFDA Medical Device 510(k) clearances and device recalls
- `enrich_website_contacts`: Verified emails (including Cloudflare XOR decode), phones, socials & 50+ technologies
- `url_to_rag_markdown`: Clean, boilerplate-free, token-counted RAG Markdown chunks
- `audit_ai_readiness`: Checks `/llms.txt`, `/sitemap.xml` & `robots.txt` for 12 AI crawlers
- `audit_domain_deliverability`: MX provider detection, SPF/DMARC policy, disposable flags & RDAP domain age
- `extract_seo_metadata`: SEO title/description lengths, OpenGraph, Twitter Cards & Schema.org JSON-LD
- `get_australian_holidays`: Australian national and state public holidays plus business-day calculator
- `scrape_appstore_reviews`: Apple App Store reviews with sentiment and topic tagging
- `search_ats_jobs`: Live open roles from Greenhouse, Lever, and Ashby career boards
- `parse_rss_feed`: RSS 2.0, Atom, Substack, YouTube, and Podcast XML feeds to clean JSON

## 1-Command Setup (Claude Desktop / Cursor / Windsurf)

### Option A: Direct Irrigating Intelligence API Key (Recommended)

Get an instant direct key (`kb_live_...`) at https://irrigatingintelligence.com/apis, then add this to your MCP config:

```json
{
  "mcpServers": {
    "irrigating-intelligence-data-apis": {
      "command": "npx",
      "args": ["-y", "kickybreaks-b2b-ai-data-mcp"],
      "env": {
        "IRRIGATING_API_KEY": "kb_live_YOUR_API_KEY"
      }
    }
  }
}
```

### Option B: RapidAPI Key (Backward Compatible)

Get a RapidAPI key at https://rapidapi.com/user/JulianRoberts, then configure:

```json
{
  "mcpServers": {
    "kickybreaks-data-apis": {
      "command": "npx",
      "args": ["-y", "kickybreaks-b2b-ai-data-mcp"],
      "env": {
        "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

## Links
- Catalog & Direct API Key: https://irrigatingintelligence.com/apis
- Interactive Playground & OpenAPI Spec: https://irrigatingintelligence.com/openapi.json
- Hosted Stateless Streamable HTTP MCP: `https://irrigatingintelligence.com/api/mcp`
- 11 Batch Apify Actors: https://apify.com/kickybreaks
- GitHub Starter Kit & 6 n8n Workflows: https://github.com/SgtClickClack/b2b-ai-data-apis-starter
