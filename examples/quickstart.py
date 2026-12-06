"""Quickstart examples for Irrigating Intelligence B2B & AI Data APIs on RapidAPI."""

import os
import urllib.parse
import urllib.request
import json

RAPIDAPI_KEY = os.environ.get("RAPIDAPI_KEY", "YOUR_RAPIDAPI_KEY")


def call_rapidapi(host: str, path: str, params: dict) -> dict:
    query = urllib.parse.urlencode(params)
    url = f"https://{host}{path}?{query}"
    req = urllib.request.Request(
        url,
        headers={
            "x-rapidapi-key": RAPIDAPI_KEY,
            "x-rapidapi-host": host,
        },
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    # 1. Australian ABN Lookup
    abn = call_rapidapi(
        "australian-abn-business-register-lookup.p.rapidapi.com",
        "/api/abn",
        {"q": "Atlassian"},
    )
    print("ABN Lookup:", json.dumps(abn, indent=2)[:400])

    # 2. AI-Readiness & llms.txt Audit
    geo = call_rapidapi(
        "ai-readiness-llms-txt-ai-bot-robots-txt-auditor-api.p.rapidapi.com",
        "/api/ai-readiness",
        {"url": "https://stripe.com"},
    )
    print("AI-Readiness Score:", geo.get("aiReadinessScore"))
