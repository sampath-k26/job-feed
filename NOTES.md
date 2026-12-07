## What Broke & What Changed
- **Test 1 (`normalize_city`):** City lookup was case-sensitive; fixed with `.lower()` in `jobfeed/feed.py`.
- **Test 2 (`min_years`):** Returned last number in `nums` (max) instead of first; changed to `nums[0]`.
- **Test 3 (`dedupe`):** Key comparison was case-sensitive; lowercased `company`, `title`, and `city` in `seen`.
- **Backend & API:** Added `search()` in `jobfeed/feed.py`, stdlib HTTP server (`jobfeed/server.py`), and Vercel endpoints (`api/jobs.py`, `api/cities.py`).
- **Frontend & Deploy:** Built mobile-first React UI in `frontend/` (`CITY_ALIASES` dropdown, search input, `Freshers Only` toggle, 404 page) wired to `/jobs` & `/api/cities` via `vercel.json`.
- **Vercel fix:** Removed `"functions"` from `vercel.json` (fixed `[unused_function]`), added `class handler`, and added `requirements.txt`.
- **Thrown away:** Deleted temporary duplicated `frontend/src/data/jobs.json`, `frontend/src/utils/feed.js`, and `frontend/vercel.json`; left `tests/test_feed.py` untouched.
