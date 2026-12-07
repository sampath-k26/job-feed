## What Broke & What Changed
- **Test 1 (`normalize_city`):** City lookup was case-sensitive; fixed by calling `.lower()` in `normalize_city` in `jobfeed/feed.py`.
- **Test 2 (`min_years`):** `min_years` returned the last element of `nums` (max years) when present; changed it to return the first element (`nums[0]`).
- **Test 3 (`dedupe`):** Duplicate detection was case-sensitive; added `.lower()` to the job fields when adding keys to `seen` in `dedupe`.
- **Backend (`search`):** Added `search(jobs, city=None, role_contains=None, fresher_only=True)` in `jobfeed/feed.py` to dedupe, filter by fresher status/normalized city/title substring, and sort newest first by `posted_on`.
- **Thrown away:** Nothing thrown away; all existing function names and `tests/test_feed.py` were left unchanged.
