# irrigating-intelligence (Python SDK)

Official zero-dependency Python (`3.9+`) client for all 15 Irrigating Intelligence B2B, Australian KYB, SEC EDGAR, openFDA 510(k), Enrichment, and AI/RAG APIs.

- **API Catalog & 100 Free Calls (No Card):** https://irrigatingintelligence.com/apis
- **Developer Portal & Playground:** https://irrigatingintelligence.com/dashboard
- **Live 30-Day Status Page:** https://irrigatingintelligence.com/status

## Installation

```bash
pip install irrigating-intelligence
```

## Quick Start

```python
import os
from irrigating_intelligence import IrrigatingClient

client = IrrigatingClient(os.environ["IRRIGATING_API_KEY"])

kyb = client.au_kyb(abn="53102443916")
startups = client.sec_form_d(days=14, limit=5, operatingOnly=True)
enriched = client.enrich(url="https://irrigatingintelligence.com")
```
