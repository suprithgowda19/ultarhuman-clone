"""Preview the exported storefront with Python's static file server."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent
STATIC = ROOT / "static"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8770)
    args = parser.parse_args()
    if not (STATIC / "index.html").is_file():
        parser.error("generate the static files with python build_static.py first")

    handler = partial(SimpleHTTPRequestHandler, directory=str(STATIC))
    with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
        print(f"Static storefront at http://127.0.0.1:{args.port}/in/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
