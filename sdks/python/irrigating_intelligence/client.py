"""Zero-dependency HTTP client covering all 15 Irrigating Intelligence APIs."""

from __future__ import annotations

import json
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Callable, Dict, Optional


class IrrigatingApiError(Exception):
    """Raised when the Irrigating Intelligence API returns a non-2xx response."""

    def __init__(self, message: str, status: int, body: Any = None) -> None:
        super().__init__(message)
        self.message = message
        self.status = status
        self.body = body


class IrrigatingClient:
    """Official zero-dependency Python client for Irrigating Intelligence."""

    def __init__(
        self,
        api_key: str,
        *,
        base_url: str = "https://irrigatingintelligence.com",
        timeout: float = 20.0,
        opener: Optional[Callable[[urllib.request.Request, float], Any]] = None,
    ) -> None:
        cleaned = (api_key or "").strip()
        if not cleaned:
            raise ValueError("IrrigatingClient requires a non-empty API key.")
        self.api_key = cleaned
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self._opener = opener

    def _request(
        self,
        method: str,
        path: str,
        params: Optional[Dict[str, Any]] = None,
        payload: Optional[Dict[str, Any]] = None,
        skip_auth: bool = False,
    ) -> Dict[str, Any]:
        clean_params: Dict[str, str] = {}
        if params:
            for k, v in params.items():
                if v is None or v == "":
                    continue
                if isinstance(v, bool):
                    clean_params[k] = "true" if v else "false"
                else:
                    clean_params[k] = str(v)

        url = f"{self.base_url}{path}"
        if clean_params:
            url = f"{url}?{urllib.parse.urlencode(clean_params)}"

        headers: Dict[str, str] = {"Accept": "application/json"}
        if not skip_auth:
            headers["X-API-Key"] = self.api_key
        data_bytes: Optional[bytes] = None
        if payload is not None:
            headers["Content-Type"] = "application/json"
            data_bytes = json.dumps(payload).encode("utf-8")

        req = urllib.request.Request(url, data=data_bytes, headers=headers, method=method)

        try:
            if self._opener is not None:
                resp_status, raw_body = self._opener(req, self.timeout)
            else:
                with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                    resp_status = resp.status
                    raw_body = resp.read().decode("utf-8")
        except urllib.error.HTTPError as exc:
            err_text = exc.read().decode("utf-8", errors="replace") if exc.fp else ""
            try:
                err_body = json.loads(err_text) if err_text else {}
            except json.JSONDecodeError:
                err_body = {"raw": err_text}
            msg = (
                str(err_body.get("error"))
                if isinstance(err_body, dict) and err_body.get("error")
                else f"Request failed with HTTP {exc.code}"
            )
            raise IrrigatingApiError(msg, exc.code, err_body) from exc

        try:
            parsed = json.loads(raw_body) if raw_body else {}
        except json.JSONDecodeError:
            parsed = {"raw": raw_body}

        if resp_status >= 400:
            msg = (
                str(parsed.get("error"))
                if isinstance(parsed, dict) and parsed.get("error")
                else f"Request failed with HTTP {resp_status}"
            )
            raise IrrigatingApiError(msg, resp_status, parsed)

        return parsed

    def au_kyb(
        self,
        *,
        abn: Optional[str] = None,
        q: Optional[str] = None,
        includeTenders: Optional[bool] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET", "/api/au-kyb", {"abn": abn, "q": q, "includeTenders": includeTenders}
        )

    def abn(
        self,
        *,
        abn: Optional[str] = None,
        q: Optional[str] = None,
        query: Optional[str] = None,
        limit: Optional[int] = None,
        activeOnly: Optional[bool] = None,
        state: Optional[str] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/abn",
            {
                "abn": abn,
                "q": q,
                "query": query,
                "limit": limit,
                "activeOnly": activeOnly,
                "state": state,
            },
        )

    def tenders(
        self,
        *,
        keyword: Optional[str] = None,
        q: Optional[str] = None,
        source: Optional[str] = None,
        agency: Optional[str] = None,
        limit: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/tenders",
            {"keyword": keyword, "q": q, "source": source, "agency": agency, "limit": limit},
        )

    def au_holidays(
        self,
        *,
        state: Optional[str] = None,
        year: Optional[int] = None,
        from_date: Optional[str] = None,
        to_date: Optional[str] = None,
        addBusinessDays: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/au-holidays",
            {
                "state": state,
                "year": year,
                "from": from_date,
                "to": to_date,
                "addBusinessDays": addBusinessDays,
            },
        )

    def sec_form_d(
        self,
        *,
        q: Optional[str] = None,
        state: Optional[str] = None,
        days: Optional[int] = None,
        limit: Optional[int] = None,
        operatingOnly: Optional[bool] = None,
        excludeAmendments: Optional[bool] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/sec-form-d",
            {
                "q": q,
                "state": state,
                "days": days,
                "limit": limit,
                "operatingOnly": operatingOnly,
                "excludeAmendments": excludeAmendments,
            },
        )

    def sec_signals(
        self,
        *,
        signalType: Optional[str] = None,
        q: Optional[str] = None,
        state: Optional[str] = None,
        days: Optional[int] = None,
        limit: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/sec-signals",
            {"signalType": signalType, "q": q, "state": state, "days": days, "limit": limit},
        )

    def fda_signals(
        self,
        *,
        type: Optional[str] = None,
        q: Optional[str] = None,
        state: Optional[str] = None,
        productCode: Optional[str] = None,
        days: Optional[int] = None,
        limit: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/fda-signals",
            {"type": type, "q": q, "state": state, "productCode": productCode, "days": days, "limit": limit},
        )

    def enrich(
        self,
        *,
        url: str,
        maxPages: Optional[int] = None,
        icp: Optional[str] = None,
        requiredTech: Optional[str] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/enrich",
            {"url": url, "maxPages": maxPages, "icp": icp, "requiredTech": requiredTech},
        )

    def domain_intel(self, *, domain: Optional[str] = None, email: Optional[str] = None) -> Dict[str, Any]:
        return self._request("GET", "/api/domain-intel", {"domain": domain, "email": email})

    def jobs(
        self,
        *,
        url: Optional[str] = None,
        ats: Optional[str] = None,
        slug: Optional[str] = None,
        keyword: Optional[str] = None,
        location: Optional[str] = None,
        remoteOnly: Optional[bool] = None,
        limit: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/jobs",
            {
                "url": url,
                "ats": ats,
                "slug": slug,
                "keyword": keyword,
                "location": location,
                "remoteOnly": remoteOnly,
                "limit": limit,
            },
        )

    def appstore_reviews(
        self,
        *,
        appId: Optional[str] = None,
        search: Optional[str] = None,
        country: Optional[str] = None,
        limit: Optional[int] = None,
        minRating: Optional[int] = None,
        maxRating: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            "/api/appstore-reviews",
            {
                "appId": appId,
                "search": search,
                "country": country,
                "limit": limit,
                "minRating": minRating,
                "maxRating": maxRating,
            },
        )

    def markdown(
        self,
        *,
        url: str,
        chunkSize: Optional[int] = None,
        overlap: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET", "/api/markdown", {"url": url, "chunkSize": chunkSize, "overlap": overlap}
        )

    def ai_readiness(self, *, url: Optional[str] = None, domain: Optional[str] = None) -> Dict[str, Any]:
        return self._request("GET", "/api/ai-readiness", {"url": url, "domain": domain})

    def seo_meta(self, *, url: str) -> Dict[str, Any]:
        return self._request("GET", "/api/seo-meta", {"url": url})

    def rss_to_json(
        self, *, url: str, limit: Optional[int] = None, keyword: Optional[str] = None
    ) -> Dict[str, Any]:
        return self._request("GET", "/api/rss-to-json", {"url": url, "limit": limit, "keyword": keyword})

    def portal_overview(self) -> Dict[str, Any]:
        return self._request("POST", "/api/portal", payload={"action": "overview"})

    def status(self) -> Dict[str, Any]:
        return self._request("GET", "/api/status", skip_auth=True)
