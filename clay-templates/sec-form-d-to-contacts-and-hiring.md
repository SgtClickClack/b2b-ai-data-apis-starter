# Clay Template 1: SEC Form D Newly Funded Startups -> Contacts, Tech Stack, Deliverability & Hiring Signals

Use this 4-column Clay HTTP API enrichment waterfall at `$19/month` (`10,000` calls) instead of stacking separate Clay credits and `$55+/mo` SEC feeds.

## Prerequisites
- Direct API key (`kb_free_...` or `kb_live_...`) from `https://irrigatingintelligence.com/apis#free-key`
- Optional: custom domain lookup column (`{{domain}}`)

## Column 1: Pull Operating-Company Form D Filings (`/api/sec-form-d`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/sec-form-d?days=14&operatingOnly=true&excludeAmendments=true&limit=25`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `filings[*].companyName`, `filings[*].state`, `filings[*].filingDate`, `filings[*].edgarUrl`

## Column 2: Extract Contacts, Cloudflare Emails & 50+ Tech Stack (`/api/enrich`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/enrich?url=https://{{domain}}&maxPages=2`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `primaryEmail`, `emails`, `phones`, `linkedinUrl`, `technologies`, `hasCareersPage`, `careersUrl`

## Column 3: Verify Email Provider, MX/SPF/DMARC & Domain Age (`/api/domain-intel`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/domain-intel?domain={{domain}}`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `deliverability.emailProvider`, `deliverability.dmarcPolicy`, `registration.domainAgeDays`

## Column 4: Detect Live Engineering & GTM Hiring Surge (`/api/jobs`)
- **HTTP Method:** `GET`
- **Endpoint URL:** `https://irrigatingintelligence.com/api/jobs?url={{careersUrl}}&limit=25`
- **Headers:** `X-API-Key: YOUR_KEY`
- **Extract Fields:** `count`, `jobs[*].title`, `jobs[*].location`, `jobs[*].url`
