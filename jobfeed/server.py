"""Lightweight standard-library HTTP server exposing jobfeed search as JSON API."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from jobfeed.feed import load, normalize_city, search

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_DATA_PATH = ROOT_DIR / "data" / "jobs.json"


def _parse_bool(value, default=True):
    if value is None:
        return default
    v = str(value).strip().lower()
    if v in ("false", "0", "no", "off"):
        return False
    if v in ("true", "1", "yes", "on"):
        return True
    return default


def get_jobs_payload(query_params):
    """Run jobfeed.search from parsed HTTP query parameters."""
    city = query_params.get("city", [None])[0]
    role = query_params.get("q", query_params.get("role_contains", [None]))[0]
    fresher_raw = query_params.get("fresher_only", [None])[0]
    fresher_only = _parse_bool(fresher_raw, default=True)

    jobs = load(str(DEFAULT_DATA_PATH))
    return search(jobs, city=city, role_contains=role, fresher_only=fresher_only)


def get_cities_payload():
    """Return all unique normalized cities from the dataset and source count."""
    jobs = load(str(DEFAULT_DATA_PATH))
    cities = sorted({normalize_city(j["city"]) for j in jobs if j.get("city")})
    return {
        "cities": cities,
        "total": len(jobs),
    }


class FeedHTTPHandler(BaseHTTPRequestHandler):
    """HTTP handler serving GET /jobs and GET /api/cities."""

    def _send_json(self, status_code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/") or "/"
        params = parse_qs(parsed.query)

        if path in ("/jobs", "/api/jobs"):
            self._send_json(200, get_jobs_payload(params))
        elif path in ("/cities", "/api/cities"):
            self._send_json(200, get_cities_payload())
        else:
            self._send_json(404, {"error": "Not found"})

    def log_message(self, format, *args):
        # Keep test/CLI output clean unless explicitly running server
        if os.environ.get("JOBFEED_QUIET") == "1":
            return
        super().log_message(format, *args)


def run_server(host="127.0.0.1", port=8000):
    server = ThreadingHTTPServer((host, port), FeedHTTPHandler)
    print(f"JobFeed API listening on http://{host}:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    run_server(port=port)
