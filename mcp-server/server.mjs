#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const DIRECT_API_KEY = process.env.IRRIGATING_API_KEY || process.env.API_KEY || process.env.KICKYBREAKS_API_KEY || '';
const DIRECT_BASE_URL = (process.env.IRRIGATING_BASE_URL || 'https://irrigatingintelligence.com').replace(/\/+$/, '');
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || '';

const TOOLS = [
    {
        name: 'check_api_health',
        description: 'FREE tool (no API key required). Check live Irrigating Intelligence API status, available endpoints, latency, and catalog links.',
        free: true,
        path: '/api/health',
        inputSchema: { type: 'object', properties: {} },
    },
    {
        name: 'lookup_australian_abn',
        description: 'Look up an Australian company by 11-digit ABN, 9-digit ACN, or business name via the official Australian Business Register (ABR). Returns entity status, GST registration, entity type, ACN/ASIC, state, and postcode.',
        host: 'australian-abn-business-register-lookup.p.rapidapi.com',
        path: '/api/abn',
        inputSchema: {
            type: 'object',
            properties: {
                q: { type: 'string', description: 'ABN (11 digits), ACN (9 digits), or company name (e.g. "Atlassian" or "53102443916").' },
                query: { type: 'string', description: 'Optional alias for company name or postcode search.' },
                abn: { type: 'string', description: 'Optional 11-digit ABN (e.g. "53102443916").' },
                limit: { type: 'integer', description: 'Max results (1 to 10, default 3).' },
            },
        },
    },
    {
        name: 'search_au_gov_tenders',
        description: 'Search live Australian Federal Government procurement tenders (AusTender) and grants (GrantConnect) by keyword.',
        host: 'australian-gov-tenders-grants-api.p.rapidapi.com',
        path: '/api/tenders',
        inputSchema: {
            type: 'object',
            properties: {
                q: { type: 'string', description: 'Keyword filter for open tenders and grants (e.g. "cyber", "cloud", "AI").' },
                limit: { type: 'integer', description: 'Max results (1 to 25, default 10).' },
            },
        },
    },
    {
        name: 'enrich_website_contacts',
        description: 'Extract verified emails (including Cloudflare data-cfemail XOR decoding), phone numbers, social links, and 50+ detected technologies from any public company website.',
        host: 'website-contact-cloudflare-email-tech-stack-enricher-api.p.rapidapi.com',
        path: '/api/enrich',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Public website URL or domain (e.g. "https://linear.app").' },
                maxPages: { type: 'integer', description: 'Pages to scan (1 to 5, default 2).' },
            },
            required: ['url'],
        },
    },
    {
        name: 'url_to_rag_markdown',
        description: 'Convert any public documentation page or article URL into clean, boilerplate-free, heading-aware, token-counted Markdown chunks ready for RAG and vector databases.',
        host: 'url-docs-to-clean-rag-markdown-chunker-api.p.rapidapi.com',
        path: '/api/markdown',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Target public webpage URL to convert to clean Markdown chunks.' },
                chunkSize: { type: 'integer', description: 'Characters per chunk (400 to 8000, default 2000).' },
            },
            required: ['url'],
        },
    },
    {
        name: 'search_sec_form_d_funding',
        description: 'Query official US SEC EDGAR Form D private funding filings with investment funds, LPs, SPVs, and duplicate D/A amendments automatically filtered out.',
        host: 'sec-form-d-operating-company-funding-signals-api.p.rapidapi.com',
        path: '/api/sec-form-d',
        inputSchema: {
            type: 'object',
            properties: {
                q: { type: 'string', description: 'Optional keyword filter (e.g. "AI", "Robotics").' },
                state: { type: 'string', description: 'Optional two-letter US state code (e.g. "CA", "NY").' },
                days: { type: 'integer', description: 'Lookback window in days (1 to 90, default 14).' },
                operatingOnly: { type: 'boolean', description: 'Filter out investment funds, LPs, and SPVs (default true).' },
                limit: { type: 'integer', description: 'Max filings to return (1 to 50, default 10).' },
            },
        },
    },
    {
        name: 'audit_ai_readiness',
        description: 'Audit any public website for Generative Engine Optimization (GEO): checks /llms.txt, /llms-full.txt, XML sitemaps, and robots.txt rules for 12 AI crawlers (GPTBot, ClaudeBot, PerplexityBot).',
        host: 'ai-readiness-llms-txt-ai-bot-robots-txt-auditor-api.p.rapidapi.com',
        path: '/api/ai-readiness',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Public website URL or domain (e.g. "https://irrigatingintelligence.com").' },
            },
            required: ['url'],
        },
    },
    {
        name: 'audit_domain_deliverability',
        description: 'Audit a domain or email address for MX records, email provider (Google Workspace, Microsoft 365, Proofpoint), SPF, DMARC policy, disposable flags, and IANA RDAP domain age.',
        host: 'domain-rdap-dns-email-deliverability-intel-api.p.rapidapi.com',
        path: '/api/domain-intel',
        inputSchema: {
            type: 'object',
            properties: {
                domain: { type: 'string', description: 'Bare domain to audit (e.g. "stripe.com").' },
                email: { type: 'string', description: 'Optional email address to validate and extract domain from.' },
            },
        },
    },
    {
        name: 'extract_seo_metadata',
        description: 'Extract SEO title/description lengths, canonical URL, OpenGraph, Twitter Cards, Schema.org JSON-LD blocks, H1 to H3 outlines, word count, and image alt-text coverage.',
        host: 'seo-metadata-opengraph-json-ld-extractor-api.p.rapidapi.com',
        path: '/api/seo-meta',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Public webpage URL (e.g. "https://stripe.com").' },
            },
            required: ['url'],
        },
    },
    {
        name: 'get_australian_holidays',
        description: 'Get Australian national and state/territory public holidays plus working/business-day calculations.',
        host: 'australian-public-holidays-business-days-api.p.rapidapi.com',
        path: '/api/au-holidays',
        inputSchema: {
            type: 'object',
            properties: {
                year: { type: 'integer', description: 'Calendar year (2000 to 2100, default current year).' },
                state: { type: 'string', description: 'State/territory code: NAT, NSW, VIC, QLD, WA, SA, TAS, ACT, or NT.' },
                from: { type: 'string', description: 'Optional start date YYYY-MM-DD for business-day count.' },
                to: { type: 'string', description: 'Optional end date YYYY-MM-DD for business-day count.' },
                addBusinessDays: { type: 'integer', description: 'Optional business days to add to "from" date.' },
            },
        },
    },
    {
        name: 'scrape_appstore_reviews',
        description: 'Fetch Apple App Store user reviews from official iTunes feeds with automatic sentiment and topic tagging (bug, pricing, feature-request, UX).',
        host: 'apple-app-store-reviews-sentiment-api.p.rapidapi.com',
        path: '/api/appstore-reviews',
        inputSchema: {
            type: 'object',
            properties: {
                appId: { type: 'string', description: 'Apple App Store numeric ID or URL (e.g. "1232780281").' },
                search: { type: 'string', description: 'Optional app name search if appId is unknown (e.g. "Notion").' },
                country: { type: 'string', description: 'Two-letter storefront code (default "us", e.g. "au").' },
                limit: { type: 'integer', description: 'Max reviews (1 to 200, default 25).' },
                minRating: { type: 'integer', description: 'Minimum star rating 1 to 5.' },
                maxRating: { type: 'integer', description: 'Maximum star rating 1 to 5.' },
            },
        },
    },
    {
        name: 'search_ats_jobs',
        description: 'Fetch live open job postings from Greenhouse, Lever, or Ashby company career boards in one unified JSON schema.',
        host: 'greenhouse-lever-ashby-company-jobs-api.p.rapidapi.com',
        path: '/api/jobs',
        inputSchema: {
            type: 'object',
            properties: {
                ats: { type: 'string', description: 'ATS provider: "greenhouse", "lever", or "ashby".' },
                slug: { type: 'string', description: 'Company board slug (e.g. "linear", "stripe", "anthropic").' },
                url: { type: 'string', description: 'Optional full Greenhouse/Lever/Ashby board URL (auto-detects provider and slug).' },
                keyword: { type: 'string', description: 'Optional keyword filter (e.g. "Engineer,AI").' },
                location: { type: 'string', description: 'Optional location filter (e.g. "Remote,Australia").' },
                remoteOnly: { type: 'boolean', description: 'Set true to return only remote roles.' },
                limit: { type: 'integer', description: 'Max jobs (1 to 200, default 25).' },
            },
        },
    },
    {
        name: 'parse_rss_feed',
        description: 'Parse any public RSS 2.0, Atom, Substack, YouTube, or Podcast XML feed into clean JSON with HTML stripped, ISO-8601 timestamps, and media enclosures.',
        host: 'rss-atom-podcast-feed-to-clean-json-api.p.rapidapi.com',
        path: '/api/rss-to-json',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Public RSS, Atom, or Podcast XML URL.' },
                limit: { type: 'integer', description: 'Max items (1 to 100, default 20).' },
                keyword: { type: 'string', description: 'Optional keyword filter.' },
            },
            required: ['url'],
        },
    },
    {
        name: 'lookup_australian_kyb',
        description: 'Run unified Australian KYB verification: ATO Modulus-89 checksum, live ABR ABN/GST status, ASIC Companies & Business Names, ACNC Charities, and AusTender federal contracts.',
        directOnly: true,
        path: '/api/au-kyb',
        inputSchema: {
            type: 'object',
            properties: {
                abn: { type: 'string', description: 'Optional 11-digit ABN (e.g. "53102443916").' },
                q: { type: 'string', description: 'Optional company or charity name (e.g. "Atlassian").' },
                includeTenders: { type: 'boolean', description: 'Include active AusTender contract check (default true).' },
            },
        },
    },
    {
        name: 'search_sec_corporate_signals',
        description: 'Query official SEC EDGAR Form 8-K (M&A, executive changes, cyber), S-1/F-1 (IPO pipeline), and Form 4/144 insider transactions.',
        directOnly: true,
        path: '/api/sec-signals',
        inputSchema: {
            type: 'object',
            properties: {
                signalType: { type: 'string', description: '"all", "8k", "ipo", or "insider" (default "all").' },
                q: { type: 'string', description: 'Optional keyword filter.' },
                state: { type: 'string', description: 'Optional two-letter US state code.' },
                days: { type: 'integer', description: 'Lookback window in days (1 to 90, default 14).' },
                limit: { type: 'integer', description: 'Max filings (1 to 50, default 20).' },
            },
        },
    },
    {
        name: 'search_fda_device_signals',
        description: 'Query official openFDA Medical Device 510(k) clearances and device recalls by applicant, device name, product code, state, and date window.',
        directOnly: true,
        path: '/api/fda-signals',
        inputSchema: {
            type: 'object',
            properties: {
                type: { type: 'string', description: '"510k" (default) or "recall".' },
                q: { type: 'string', description: 'Optional applicant or device keyword.' },
                state: { type: 'string', description: 'Optional two-letter US state code.' },
                productCode: { type: 'string', description: 'Optional FDA product code (e.g. "LLZ").' },
                days: { type: 'integer', description: 'Lookback window in days (1 to 365, default 90).' },
                limit: { type: 'integer', description: 'Max records (1 to 50, default 20).' },
            },
        },
    },
];

const server = new Server(
    { name: 'kickybreaks-b2b-ai-data-mcp', version: '1.1.0' },
    { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })),
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const tool = TOOLS.find((t) => t.name === request.params.name);
    if (!tool) {
        return { isError: true, content: [{ type: 'text', text: `Unknown tool: ${request.params.name}` }] };
    }

    const params = new URLSearchParams();
    const args = request.params.arguments || {};
    for (const [k, v] of Object.entries(args)) {
        if (v !== undefined && v !== null && String(v).trim() !== '') {
            params.set(k, String(v));
        }
    }
    const qs = params.toString();

    let endpoint;
    let headers = {};

    if (tool.free) {
        endpoint = `${DIRECT_BASE_URL}${tool.path}${qs ? `?${qs}` : ''}`;
    } else if (DIRECT_API_KEY) {
        endpoint = `${DIRECT_BASE_URL}${tool.path}${qs ? `?${qs}` : ''}`;
        headers = { 'X-API-Key': DIRECT_API_KEY };
    } else if (tool.directOnly) {
        return {
            isError: true,
            content: [{
                type: 'text',
                text: `${tool.name} requires a direct IRRIGATING_API_KEY (get 100 free calls at https://irrigatingintelligence.com/apis#free-key).`,
            }],
        };
    } else if (RAPIDAPI_KEY) {
        endpoint = `https://${tool.host}${tool.path}${qs ? `?${qs}` : ''}`;
        headers = {
            'x-rapidapi-key': RAPIDAPI_KEY,
            'x-rapidapi-host': tool.host,
        };
    } else {
        return {
            isError: true,
            content: [{
                type: 'text',
                text: 'Missing API key. Set IRRIGATING_API_KEY (get a direct key at https://irrigatingintelligence.com/apis) or RAPIDAPI_KEY (https://rapidapi.com/user/JulianRoberts).',
            }],
        };
    }

    const res = await fetch(endpoint, { headers });
    const text = await res.text();
    return {
        isError: !res.ok,
        content: [{ type: 'text', text }],
    };
});

const transport = new StdioServerTransport();
await server.connect(transport);
