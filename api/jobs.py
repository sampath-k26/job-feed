import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from jobfeed.server import FeedHTTPHandler  # noqa: E402


class handler(FeedHTTPHandler):
    pass
