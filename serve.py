"""Minimal local static server for the INSYRAA Ambassador Certificate experience."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import mimetypes
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ambassador.campuscrew.in")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("application/javascript", ".js")


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), partial(Handler, directory=ROOT))
    print(f"Serving INSYRAA Ambassador Certificate at http://127.0.0.1:{PORT}/")
    print(f"Direct link: http://127.0.0.1:{PORT}/Certificate/sivaganesh-mu9bu3eqne.html")
    print("Customize via query params: ?name=Your+Name&college=Your+College")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
