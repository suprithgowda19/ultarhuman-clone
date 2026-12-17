"""Serve the captured Ultrahuman India homepage and its local dependencies."""
import argparse
import json
import re
import shutil
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
ORIGIN = "https://www.ultrahuman.com"
LOCAL_PAGE = ROOT / "index.html"
ASSETS = json.loads((ROOT / "assets" / "manifest.json").read_text(encoding="utf-8"))["assets"]
LINKS = {
    urlsplit(link).path
    for link in re.findall(r'<a\b[^>]*?\bhref="([^"]+)"', LOCAL_PAGE.read_text(encoding="utf-8"))
    if link.startswith("/") and not link.startswith("//")
}
CSP = (
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; "
    "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
    "font-src 'self' data:; media-src 'self' blob:; connect-src 'self'; "
    "worker-src 'self' blob:; frame-src 'self' blob:; "
    "object-src 'none'; form-action 'none'; base-uri 'self'"
)
RANGES = re.compile(r"bytes=(\d*)-(\d*)")
CDN_RESOURCE = re.compile(r"^/__assets/cdn\.speedsize\.com/[^/]+/(https?://.+)$")


def find_asset(key, path):
    asset = ASSETS.get(key) or ASSETS.get(path)
    if asset:
        return asset
    # The CDN may add size directives after the source URL or rewrite them at runtime.
    match = CDN_RESOURCE.match(unquote(key))
    if not match:
        return None
    origin = urlsplit(match.group(1))
    normalized_path = re.sub(r"/(?:w_|h_|f_|q_)[^/?]+(?:/|$)", "/", origin.path).rstrip("/")
    direct = ASSETS.get(f"/__assets/{origin.netloc}{normalized_path}")
    if direct:
        return direct
    for candidate, entry in ASSETS.items():
        candidate_match = CDN_RESOURCE.match(unquote(candidate))
        if candidate_match:
            source = urlsplit(candidate_match.group(1))
            if source.netloc == origin.netloc and source.path == normalized_path:
                return entry
    return None


class MirrorHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.serve(send_body=True)

    def do_HEAD(self):
        self.serve(send_body=False)

    def serve(self, send_body):
        path = urlsplit(self.path).path
        if path in ("/", "/in", "/in/", "/index.html"):
            filename, content_type = LOCAL_PAGE, "text/html; charset=utf-8"
        elif path.startswith("/_vercel/"):
            # The homepage includes Vercel analytics hooks.
            self.send_response(204)
            self.end_headers()
            return
        else:
            asset = find_asset(self.path, path)
            if asset:
                filename, content_type = ROOT / asset["file"], asset["type"]
            elif path in LINKS and self.headers.get("Sec-Fetch-Mode") == "navigate":
                self.send_response(302)
                self.send_header("Location", ORIGIN + self.path)
                self.end_headers()
                return
            else:
                self.send_error(404, "Resource is outside the local snapshot")
                return
        try:
            total = filename.stat().st_size
        except FileNotFoundError:
            self.send_error(404)
            return

        start, end, status = 0, total - 1, 200
        range_header = self.headers.get("Range")
        if range_header:
            requested = RANGES.fullmatch(range_header)
            if requested and any(requested.groups()):
                first, last = requested.groups()
                if first:
                    start = int(first)
                    end = min(int(last), end) if last else end
                else:
                    start = max(total - int(last), 0)
            if not requested or not any(requested.groups()) or start > end:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{total}")
                self.end_headers()
                return
            status = 206

        length = end - start + 1
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(length))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Security-Policy", CSP)
        self.send_header("Referrer-Policy", "no-referrer")
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{total}")
        self.end_headers()
        if send_body:
            try:
                with filename.open("rb") as stream:
                    if status == 200:
                        shutil.copyfileobj(stream, self.wfile)
                    else:
                        stream.seek(start)
                        while length:
                            chunk = stream.read(min(length, 256 * 1024))
                            if not chunk:
                                break
                            self.wfile.write(chunk)
                            length -= len(chunk)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                pass


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8766)
    settings = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", settings.port), MirrorHandler) as server:
        print(f"Ultrahuman snapshot available at http://127.0.0.1:{settings.port}/in/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
