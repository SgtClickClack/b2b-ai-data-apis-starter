# Clay Template 3: Agency SEO, AI-Readiness (`/llms.txt`) & RAG Markdown Audit Pipeline

Score B2B SaaS prospects on Generative Engine Optimization (GEO), extract clean metadata, and pull vector-ready documentation chunks in Clay without browser credits.

## Column 1: Audit `/llms.txt` & 12 AI Crawlers (`/api/ai-readiness`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/ai-readiness?url=https://{{domain}}`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `aiReadinessScore`, `llmsTxt.found`, `llmsFullTxt.found`, `robotsTxt.crawlers`

## Column 2: Extract OpenGraph, Schema.org JSON-LD & Heading Outline (`/api/seo-meta`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/seo-meta?url=https://{{domain}}`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `title.text`, `description.text`, `canonicalUrl`, `jsonLdTypes`, `wordCount`

## Column 3: Clean Docs-to-RAG Markdown Chunks (`/api/markdown`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/markdown?url={{docsUrl}}&chunkSize=2000`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `markdown`, `chunks[*].heading`, `chunks[*].estimatedTokens`
