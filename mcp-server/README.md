# kickybreaks-b2b-ai-data-mcp

One-command **Model Context Protocol (MCP)** server giving AI agents (Claude Desktop, Cursor, Windsurf, Antigravity) direct tool access to **Irrigating Intelligence B2B, Australian Government, and AI/RAG Data APIs**:

- `lookup_australian_abn`: Official Australian Business Register (ABR) ABN/ACN/GST lookup
- `search_au_gov_tenders`: Live Australian Federal Government AusTender & GrantConnect search
- `enrich_website_contacts`: Verified emails (including Cloudflare XOR decode), phones, socials & 50+ technologies
- `audit_domain_deliverability`: MX provider detection, SPF/DMARC policy, disposable flags & RDAP domain age
- `audit_ai_readiness`: Checks `/llms.txt`, `/sitemap.xml` & `robots.txt` for 12 AI crawlers
- `url_to_rag_markdown`: Clean, boilerplate-free, token-counted RAG Markdown chunks

## 1-Command Setup (Claude Desktop / Cursor / Windsurf)

Get a free API key at https://rapidapi.com/user/JulianRoberts (or https://api.market/store/kickybreaks/b2b-ai-data-suite), then add this to your MCP config:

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
