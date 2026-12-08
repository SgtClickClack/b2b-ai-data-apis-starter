---
name: irrigating-intelligence
description: Query 15 fast HTTP-first B2B, Australian KYB/Government (ABR, ASIC, ACNC, AusTender), SEC EDGAR (Form D, 8-K, S-1, Form 4), openFDA 510(k) MedTech, Website Enrichment, Domain Deliverability, AI-Readiness, and RAG Markdown APIs via Irrigating Intelligence.
metadata: {"openclaw":{"requires":{"env":["IRRIGATING_API_KEY"]},"envVars":[{"name":"IRRIGATING_API_KEY","required":true,"description":"Direct Irrigating Intelligence API key (grab 250 free calls a month with no card at https://irrigatingintelligence.com/apis#free-key)"}],"tools":{"lookup_australian_kyb":{"description":"Verify Australian entities across ATO Modulus-89 checksum, live ABR ABN/GST status, ASIC Companies & Business Names, ACNC Charities, and active AusTender contracts.","endpoint":{"method":"GET","path":"/api/au-kyb","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","properties":{"abn":{"type":"string"},"q":{"type":"string"},"includeTenders":{"type":"boolean"}}}},"lookup_australian_abn":{"description":"Look up official Australian Business Register (ABR) ABN, ACN, GST registration, entity type, state, postcode, and trading names.","endpoint":{"method":"GET","path":"/api/abn","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","properties":{"q":{"type":"string"},"abn":{"type":"string"},"limit":{"type":"integer"}}}},"search_au_gov_tenders":{"description":"Search live AusTender procurement notices and GrantConnect federal grants by keyword.","endpoint":{"method":"GET","path":"/api/tenders","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","properties":{"q":{"type":"string"},"limit":{"type":"integer"}}}},"search_sec_form_d_funding":{"description":"Query official US SEC EDGAR Form D private funding filings with investment funds, LPs, SPVs, and duplicate D/A amendments filtered out.","endpoint":{"method":"GET","path":"/api/sec-form-d","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","properties":{"q":{"type":"string"},"state":{"type":"string"},"days":{"type":"integer"},"limit":{"type":"integer"}}}},"search_sec_corporate_signals":{"description":"Query official SEC EDGAR Form 8-K, S-1/F-1 IPO, and Form 4/144 insider signals.","endpoint":{"method":"GET","path":"/api/sec-signals","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","properties":{"signalType":{"type":"string"},"q":{"type":"string"},"days":{"type":"integer"},"limit":{"type":"integer"}}}},"search_fda_device_signals":{"description":"Query official openFDA Medical Device 510(k) clearances and device recalls.","endpoint":{"method":"GET","path":"/api/fda-signals","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","properties":{"type":{"type":"string"},"q":{"type":"string"},"state":{"type":"string"},"days":{"type":"integer"},"limit":{"type":"integer"}}}},"enrich_website_contacts":{"description":"Extract verified emails (including Cloudflare data-cfemail XOR decode), phone numbers, socials, and 50+ technologies from any company website.","endpoint":{"method":"GET","path":"/api/enrich","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","required":["url"],"properties":{"url":{"type":"string"},"maxPages":{"type":"integer"}}}},"audit_domain_deliverability":{"description":"Audit MX provider (Google Workspace, Microsoft 365, Proofpoint), SPF, DMARC, disposable email flags, and IANA RDAP age.","endpoint":{"method":"GET","path":"/api/domain-intel","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","properties":{"domain":{"type":"string"},"email":{"type":"string"}}}},"url_to_rag_markdown":{"description":"Convert any public webpage or documentation URL into clean, heading-aware, token-counted RAG Markdown chunks.","endpoint":{"method":"GET","path":"/api/markdown","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","required":["url"],"properties":{"url":{"type":"string"},"chunkSize":{"type":"integer"}}}},"audit_ai_readiness":{"description":"Audit /llms.txt, /llms-full.txt, XML sitemaps, and robots.txt rules for 12 AI crawlers.","endpoint":{"method":"GET","path":"/api/ai-readiness","baseUrl":"https://irrigatingintelligence.com","auth":{"header":"X-API-Key"}},"parameters":{"type":"object","required":["url"],"properties":{"url":{"type":"string"}}}}}}}
---

# Irrigating Intelligence B2B, Regulatory & AI Data Gateway

Use this OpenClaw skill when an autonomous agent needs fast, deterministic, HTTP-first external intelligence without headless browser overhead.

## Base URL & Authentication

- **Base URL:** `https://irrigatingintelligence.com`
- **Auth Header:** `X-API-Key: $IRRIGATING_API_KEY` (works for `kb_free_...` and `kb_live_...` keys)
- **Free Sandbox Key (250 Calls a Month, No Card):** https://irrigatingintelligence.com/apis#free-key
- **Hosted MCP Alternative:** `https://irrigatingintelligence.com/api/mcp` (`16` tools, Streamable HTTP)

## Full 15-Endpoint Routing Reference

| Operation | Path | Core Inputs |
| --- | --- | --- |
| Unified AU KYB | `GET /api/au-kyb` | `abn` or `q` |
| Australian ABN Lookup | `GET /api/abn` | `q` or `abn` |
| AU Tenders & Grants | `GET /api/tenders` | `q`, `limit` |
| SEC Form D Startups | `GET /api/sec-form-d` | `q`, `state`, `days`, `limit` |
| SEC 8-K / S-1 / Form 4 | `GET /api/sec-signals` | `signalType`, `q`, `days`, `limit` |
| openFDA 510(k) / Recalls | `GET /api/fda-signals` | `type`, `q`, `state`, `days`, `limit` |
| Website Contact & Tech | `GET /api/enrich` | `url`, `maxPages` |
| Domain RDAP & MX/DMARC | `GET /api/domain-intel` | `domain` or `email` |
| RAG Markdown Chunker | `GET /api/markdown` | `url`, `chunkSize` |
| AI-Readiness Auditor | `GET /api/ai-readiness` | `url` |
| SEO Metadata & JSON-LD | `GET /api/seo-meta` | `url` |
| Multi-ATS Jobs | `GET /api/jobs` | `ats`, `slug` or `url` |
| Apple App Store Reviews | `GET /api/appstore-reviews` | `appId` or `search` |
| AU Public Holidays | `GET /api/au-holidays` | `year`, `state` |
| RSS / Podcast to JSON | `GET /api/rss-to-json` | `url`, `limit`, `keyword` |
