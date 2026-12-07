# JobFeed (`job-feed`)

A Python + React job feed that cleans and deduplicates `data/jobs.json` (325 fictional posts) into a searchable, newest-first feed with a fresher-only default filter.

## Test Status

- **Suite:** `tests/test_feed.py` (`test_city_aliases_ignore_case`, `test_min_years_takes_the_lowest_number`, `test_dedupe_ignores_case_and_tracking_params`)
- **Status:** **3 passed** (`python3 -m pytest -q`), without modifying `tests/test_feed.py`.

## Project Structure

- `jobfeed/feed.py` — Core cleaning, deduplication (`normalize_city` + case-insensitive keys), `min_years` minimum calculation, `is_fresher`, `fresher_feed`, and `search`.
- `jobfeed/server.py` — Standard-library HTTP server exposing `/jobs` (`/api/jobs`) and `/api/cities` (`/cities`).
- `api/jobs.py`, `api/cities.py` — Vercel Python serverless entrypoints reusing `FeedHTTPHandler`.
- `frontend/` — Mobile-first React + Vite single-page UI with city dropdown, role search, `Freshers Only` toggle (default `true`), URL query-param sync, and 404 page.
- `data/jobs.json` — Source dataset of 325 job posts.
- `vercel.json` — Root Vercel build and rewrite configuration.

## Local Setup

### 1. Run Python Tests
```zsh
pip install pytest
python3 -m pytest -q
```

### 2. Run the Python API Server
No third-party Python runtime dependencies are required (uses Python's standard library `http.server`).
```zsh
python3 -m jobfeed.server
```
The API listens on `http://127.0.0.1:8000`.

### 3. Run the React Frontend
In a second terminal:
```zsh
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/jobs`, `/cities`, and `/api/*` requests to `http://127.0.0.1:8000`.

To create a production frontend build:
```zsh
npm --prefix frontend run build
```

## API Usage

### `GET /jobs` (alias: `/api/jobs`)
Filters deduplicated jobs and returns a JSON array sorted newest first by `posted_on`.

**Query parameters:**
- `city` *(optional)* — City name or alias (e.g., `Pune`, `Bangalore`, `Bengaluru`, `Delhi`). Normalized via `normalize_city`.
- `q` or `role_contains` *(optional)* — Case-insensitive substring matched against `title`.
- `fresher_only` *(optional, default `true`)* — Set to `false` (or `0`, `no`, `off`) to include all experience levels.

**Examples:**
```zsh
curl "http://127.0.0.1:8000/jobs?city=Pune&q=analyst"
curl "http://127.0.0.1:8000/jobs?city=Bengaluru&fresher_only=false"
```

### `GET /api/cities` (alias: `/cities`)
Returns all unique normalized cities dynamically computed from `data/jobs.json` along with the total source post count:
```json
{
  "cities": ["Bengaluru", "Gurugram", "Hyderabad", "Mumbai", "New Delhi", "Pune", "Remote"],
  "total": 325
}
```

## Deployment

- **Repository:** https://github.com/sampath-k26/job-feed
- **Vercel Deployment:** Deploy from the repository root (`./`) using `vercel.json` (builds `frontend/dist` and deploys `api/jobs.py` and `api/cities.py`).
- **Live URL:** `https://job-feed-frontend-iota.vercel.app/`
