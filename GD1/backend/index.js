// server.js
const http = require("http");
const url = require("url");
const userRoute = require("./routes/userRoute");

const PORT = 3000;
const server = http.createServer((req, res) => {
  const parsedUrlW = url.parse(req.url, true);
  const path = parsedUrl.pathname;

  if (path.startsWith("/users")) {
    userRoute(req, res);
  } else {
    res.writeHead(200, { "Content-Type": "application/json" });
    const response = {
      message: "✅ Server Node.js thuần đang chạy!",
      method: req.method,
      url: req.url,
    };
    res.end(JSON.stringify(response));
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});
