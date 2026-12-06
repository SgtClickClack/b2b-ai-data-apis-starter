# Clay Template 2: Australian B2B KYB, ABN/GST Verification & AusTender Buying Intent

Eliminate ABR Web Services GUID approvals, SOAP XML parsing, and `$99-$449/mo` incumbent KYB plans inside Clay.

## Column 1: Official ABR ABN, GST & ACN Verification (`/api/abn`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/abn?q={{companyName}}&limit=3`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `results[0].abn`, `results[0].entityName`, `results[0].abnStatus`, `results[0].gstRegistered`, `results[0].acn`, `results[0].state`, `results[0].postcode`

## Column 2: Check Active Government Procurement & Grants (`/api/tenders`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/tenders?q={{industryKeyword}}&limit=10`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `results[*].title`, `results[*].agency`, `results[*].closeDate`, `results[*].url`

## Column 3: Australian Website Contacts & Tech Stack (`/api/enrich`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/enrich?url=https://{{domain}}&maxPages=2`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `primaryEmail`, `phones`, `linkedinUrl`, `technologies`
