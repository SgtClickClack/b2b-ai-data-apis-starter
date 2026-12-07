# irrigating-intelligence (TypeScript / JavaScript SDK)

Official zero-dependency TypeScript and Node.js (`18+`) client for all 15 Irrigating Intelligence B2B, Australian KYB, SEC EDGAR, openFDA 510(k), Enrichment, and AI/RAG APIs.

- **API Catalog & 100 Free Calls (No Card):** https://irrigatingintelligence.com/apis
- **Developer Portal & Playground:** https://irrigatingintelligence.com/dashboard
- **Live 30-Day Status Page:** https://irrigatingintelligence.com/status

## Installation

```bash
npm install irrigating-intelligence
```

## Quick Start

```ts
import { IrrigatingClient } from 'irrigating-intelligence';

const client = new IrrigatingClient(process.env.IRRIGATING_API_KEY!);

const kyb = await client.auKyb({ abn: '53102443916' });
const startups = await client.secFormD({ days: 14, limit: 5, operatingOnly: true });
const enriched = await client.enrich({ url: 'https://irrigatingintelligence.com' });
```
