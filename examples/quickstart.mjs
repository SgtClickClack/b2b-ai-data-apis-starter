// Quickstart examples for Irrigating Intelligence B2B & AI Data APIs (Node 18+)

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || 'YOUR_RAPIDAPI_KEY';

async function callRapidApi(host, path, params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`https://${host}${path}?${qs}`, {
    headers: {
      'x-rapidapi-key': RAPIDAPI_KEY,
      'x-rapidapi-host': host,
    },
  });
  return res.json();
}

const domainIntel = await callRapidApi(
  'domain-rdap-dns-email-deliverability-intel-api.p.rapidapi.com',
  '/api/domain-intel',
  { domain: 'stripe.com' }
);
console.log('Domain Deliverability:', domainIntel.deliverability);

const rss = await callRapidApi(
  'rss-atom-podcast-feed-to-clean-json-api.p.rapidapi.com',
  '/api/rss-to-json',
  { url: 'https://news.ycombinator.com/rss', limit: '5' }
);
console.log('HN Top 5:', rss.items?.map((i) => i.title));
