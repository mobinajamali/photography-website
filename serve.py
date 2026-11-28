"""Local preview server that stops the browser from caching pages."""

import http.server
import os

PORT = 8080


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


os.chdir(os.path.dirname(os.path.abspath(__file__)))
print(f"Serving the site at http://localhost:{PORT}")
http.server.ThreadingHTTPServer(("", PORT), NoCacheHandler).serve_forever()
