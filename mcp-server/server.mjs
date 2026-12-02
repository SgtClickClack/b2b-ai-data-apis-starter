#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || '';

const TOOLS = [
    {
        name: 'lookup_australian_abn',
        description: 'Look up an Australian company by ABN, ACN, or business name via the official Australian Business Register (ABR). Returns entity status, GST registration, entity type, state, and postcode.',
        host: 'australian-abn-business-register-lookup.p.rapidapi.com',
        path: '/api/abn',
        inputSchema: {
            type: 'object',
            properties: {
                q: { type: 'string', description: 'ABN (11 digits), ACN (9 digits), or company name (e.g. "Atlassian" or "53004085616").' },
            },
            required: ['q'],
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
                q: { type: 'string', description: 'Keyword to filter open tenders and grants (e.g. "cyber", "cloud", "AI").' },
            },
            required: ['q'],
        },
    },
    {
        name: 'enrich_website_contacts',
        description: 'Extract emails (including Cloudflare-obfuscated emails), phone numbers, social links, and detected tech stack from any company website.',
        host: 'website-contact-cloudflare-email-tech-stack-enricher-api.p.rapidapi.com',
        path: '/api/enrich',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Website URL or domain (e.g. "https://linear.app").' },
            },
            required: ['url'],
        },
    },
    {
        name: 'audit_domain_deliverability',
        description: 'Audit a domain or email address for MX records, SPF, DMARC policy, email provider (Google Workspace, Microsoft 365, Proofpoint), disposable flags, and RDAP domain age.',
        host: 'domain-rdap-dns-email-deliverability-intel-api.p.rapidapi.com',
        path: '/api/domain-intel',
        inputSchema: {
            type: 'object',
            properties: {
                domain: { type: 'string', description: 'Domain name (e.g. "stripe.com").' },
                email: { type: 'string', description: 'Optional full email address (e.g. "sales@stripe.com").' },
            },
        },
    },
    {
        name: 'audit_ai_readiness',
        description: 'Audit a website for Generative Engine Optimization (GEO): checks /llms.txt, /llms-full.txt, XML sitemaps, and robots.txt allow/block status for 12 AI crawlers (GPTBot, ClaudeBot, PerplexityBot).',
        host: 'ai-readiness-llms-txt-ai-bot-robots-txt-auditor-api.p.rapidapi.com',
        path: '/api/ai-readiness',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Website URL or domain (e.g. "https://stripe.com").' },
            },
            required: ['url'],
        },
    },
    {
        name: 'url_to_rag_markdown',
        description: 'Convert any documentation page or article URL into clean, boilerplate-free, token-counted Markdown chunks ready for RAG and LLM context.',
        host: 'url-docs-to-clean-rag-markdown-chunker-api.p.rapidapi.com',
        path: '/api/markdown',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Page URL to convert to clean Markdown chunks.' },
            },
            required: ['url'],
        },
    },
];

const server = new Server(
    { name: 'kickybreaks-b2b-ai-data-mcp', version: '1.0.0' },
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
    if (!RAPIDAPI_KEY) {
        return {
            isError: true,
            content: [{ type: 'text', text: 'Missing RAPIDAPI_KEY environment variable. Get a free key at https://rapidapi.com/user/JulianRoberts' }],
        };
    }

    const params = new URLSearchParams();
    const args = (request.params.arguments || {});
    for (const [k, v] of Object.entries(args)) {
        if (v !== undefined && v !== null && String(v).trim() !== '') {
            params.set(k, String(v));
        }
    }

    const endpoint = `https://${tool.host}${tool.path}?${params.toString()}`;
    const res = await fetch(endpoint, {
        headers: {
            'x-rapidapi-key': RAPIDAPI_KEY,
            'x-rapidapi-host': tool.host,
        },
    });
    const text = await res.text();
    return {
        isError: !res.ok,
        content: [{ type: 'text', text }],
    };
});

const transport = new StdioServerTransport();
await server.connect(transport);
