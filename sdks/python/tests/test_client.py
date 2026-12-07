import json
import unittest
from irrigating_intelligence import IrrigatingApiError, IrrigatingClient


class TestIrrigatingClient(unittest.TestCase):
    def test_serializes_query_and_auth_header(self) -> None:
        recorded = []

        def fake_opener(req, timeout):
            recorded.append((req.full_url, dict(req.header_items()), timeout))
            return 200, json.dumps({"pass": True, "abn": "53102443916"})

        client = IrrigatingClient("kb_free_py_123", opener=fake_opener)
        res = client.au_kyb(abn="53102443916", includeTenders=True, q="")
        self.assertTrue(res["pass"])
        url, headers, _ = recorded[0]
        self.assertEqual(
            url,
            "https://irrigatingintelligence.com/api/au-kyb?abn=53102443916&includeTenders=true",
        )
        self.assertEqual(headers["X-api-key"], "kb_free_py_123")

    def test_raises_api_error_on_non_2xx(self) -> None:
        def fake_opener(req, timeout):
            return 401, json.dumps({"error": "Invalid key"})

        client = IrrigatingClient("kb_free_bad", opener=fake_opener)
        with self.assertRaises(IrrigatingApiError) as ctx:
            client.sec_form_d(days=7)
        self.assertEqual(ctx.exception.status, 401)
        self.assertEqual(ctx.exception.message, "Invalid key")

    def test_status_omits_auth_header(self) -> None:
        recorded = []

        def fake_opener(req, timeout):
            recorded.append(dict(req.header_items()))
            return 200, json.dumps({"overallStatus": "operational"})

        client = IrrigatingClient("kb_live_abc", opener=fake_opener)
        res = client.status()
        self.assertEqual(res["overallStatus"], "operational")
        self.assertNotIn("X-api-key", recorded[0])


if __name__ == "__main__":
    unittest.main()
