// simple-api.js
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });

  if (req.url === "/") {
    res.end(JSON.stringify({ message: "Welcome API" }));
  } else if (req.url === "/users") {
    res.end(
      JSON.stringify([
        { id: 1, name: "Uma" },
        { id: 2, name: "Maheshwari" }
      ])
    );
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not Found" }));
  }
});

server.listen(8080, () => {
  console.log(" Server running at http://localhost:8080");
});
