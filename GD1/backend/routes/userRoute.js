function userRoute(req, res) {
  if (req.method === "GET") {
    const users = [
      { id: 1, name: "Tuyen" },
      { id: 2, name: "Kim" },
    ];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  } else if (req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const newUser = JSON.parse(body);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Đã tạo user", data: newUser }));
    });
  } else {
    res.writeHead(405);
    res.end(JSON.stringify({ error: "Phương thức không được hỗ trợ" }));
  }
}

module.exports = userRoute;
