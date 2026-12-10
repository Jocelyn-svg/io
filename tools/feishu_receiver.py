"""临时工具：接收浏览器页面 POST 过来的表格数据，原样存成文件。

只监听 127.0.0.1，数据取完后即可关闭。
用法：python3 -I feishu_receiver.py <保存目录> [端口]
"""
import http.server
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(sys.argv[1])
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 8766
ROOT.mkdir(parents=True, exist_ok=True)


class Handler(http.server.BaseHTTPRequestHandler):
    def _cors(self):
        # 允许任意来源的本机页面提交，满足跨域与私有网络预检
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_POST(self):
        raw_name = self.path.strip("/").split("/")[-1]
        name = re.sub(r"[^0-9A-Za-z._-]+", "_", raw_name)[:80] or "sheet"
        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length)
        # 只接受合法 JSON，避免把别的内容写进磁盘
        json.loads(body.decode("utf-8"))
        (ROOT / (name + ".json")).write_bytes(body)
        self.send_response(200)
        self._cors()
        self.end_headers()
        self.wfile.write(("saved %s (%d bytes)" % (name, len(body))).encode("utf-8"))

    def log_message(self, *args):
        pass


http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
