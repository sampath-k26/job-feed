## What Broke & What Changed
- **Test 1 (`normalize_city`):** City lookup was case-sensitive; fixed with `.lower()` in `jobfeed/feed.py`.
- **Test 2 (`min_years`):** Returned last number in `nums` instead of smallest; updated to `min(int(n) for n in nums)`.
- **Test 3 (`dedupe`):** Key comparison was case-sensitive and ignored aliases; normalized `company`, `title`, and `normalize_city(city)` in `seen`.
- **Backend & API:** Added `search()` in `jobfeed/feed.py`, stdlib HTTP server (`jobfeed/server.py`) with dynamic normalized cities, and Vercel handlers (`api/*.py`).
- **Frontend & Deploy:** Built mobile-first React UI in `frontend/` (dynamic city dropdown, search input, `Freshers Only` toggle, 404 page) wired to `/jobs` & `/api/cities` via `vercel.json`.
- **Vercel fix:** Removed `"functions"` from `vercel.json` (fixed `[unused_function]`), added `class handler`, and added `requirements.txt`.
- **Thrown away:** Deleted temporary duplicated `frontend/src/data/jobs.json`, `frontend/src/utils/feed.js`, and `frontend/vercel.json`; left `tests/test_feed.py` untouched.
