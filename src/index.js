// {{repo_name}}: {{service_description}}
const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ service: "{{repo_name}}", status: "ok" }));
});

server.listen(process.env.PORT || 8080);
