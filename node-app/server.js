const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };

  if (req.url === "/health") return send(200, { status: "ok" });
  if (req.url === "/") {
    return send(200, { app: "node", message: "Hello from Node!", host: os.hostname() });
  }
  send(404, { error: "not found" });
});

server.listen(PORT, () => console.log(`node-app listening on :${PORT}`));
