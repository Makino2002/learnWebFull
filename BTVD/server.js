// server.js
const http = require("http");
const fs = require("fs/promises");
const path = require("path");

const PORT = process.env.PORT || 3000;

// Map route -> file
const routes = {
  "/": "index.html",
  "/index": "index.html",
  "/index.html": "index.html",
  "/product": "product.html",
  "/product.html": "product.html",
};

async function handler(req, res) {
  if (req.method !== "GET") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Method Not Allowed");
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  const fileName = routes[pathname];
  if (!fileName) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Không tìm thấy trang");
  }

  try {
    const filePath = path.join(__dirname, fileName);
    const data = await fs.readFile(filePath);
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(data);
  } catch (err) {
    console.error(err);
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Lỗi máy chủ");
  }
}

http.createServer(handler).listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
