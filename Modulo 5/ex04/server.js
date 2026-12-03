// EX04 — Servidor HTTP nativo, sem Express.
const http = require("node:http");
const servidor = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200); res.end(JSON.stringify({ mensagem: "Servidor HTTP ativo" }));
  } else if (req.method === "GET" && req.url === "/api/info") {
    res.writeHead(200); res.end(JSON.stringify({ aplicacao: "EX04", tecnologia: "Node.js HTTP" }));
  } else if (req.method === "POST" && req.url === "/api/mensagem") {
    let corpo = "";
    req.on("data", bloco => corpo += bloco);
    req.on("end", () => {
      let dados;
      try { dados = JSON.parse(corpo || "{}"); }
      catch { res.writeHead(400); return res.end(JSON.stringify({ erro: "JSON inválido" })); }
      res.writeHead(201); res.end(JSON.stringify({ recebido: dados }));
    });
  } else {
    res.writeHead(404); res.end(JSON.stringify({ erro: "Rota não encontrada" }));
  }
});
servidor.listen(3001, () => console.log("EX04 em http://localhost:3001"));
