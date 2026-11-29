#!/usr/bin/env python3
"""Servidor de teste que imita o nginx de produção: gzip_static (.gz pré-comprimido) e gzip dinâmico
para tipos de texto. Uso: python3 srv_gz.py <raiz> <porta> [gzip|plain]"""
import gzip, http.server, mimetypes, os, sys
ROOT, PORT, MODE = sys.argv[1], int(sys.argv[2]), (sys.argv[3] if len(sys.argv) > 3 else "gzip")
TEXT = (".js", ".css", ".html", ".json", ".svg", ".txt")


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass

    def do_GET(self):
        path = self.translate_path(self.path.split("?")[0])
        if os.path.isdir(path):
            path = os.path.join(path, "index.html")
        if MODE != "gzip" or "gzip" not in self.headers.get("Accept-Encoding", "") or not os.path.isfile(path):
            return super().do_GET()
        pre = path + ".gz"
        if os.path.isfile(pre):
            body = open(pre, "rb").read()
        elif path.endswith(TEXT):
            body = gzip.compress(open(path, "rb").read(), 6)
        else:
            return super().do_GET()
        self.send_response(200)
        self.send_header("Content-Type", mimetypes.guess_type(path)[0] or "application/octet-stream")
        self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


http.server.ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
