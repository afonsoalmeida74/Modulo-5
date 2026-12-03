// EX08 — Middleware de logging, autenticação simulada e validação.
const express = require("express");
const app = express();
app.use(express.json());

// Logging: regista método, URL e data de cada pedido.
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.originalUrl);
  next();
});

// Autenticação simulada: enviar o cabeçalho x-api-key: aula123.
function autenticar(req, res, next) {
  if (req.headers["x-api-key"] !== "aula123")
    return res.status(401).json({ erro: "Não autenticado" });
  next();
}

// Validação simples do corpo.
function validarLivro(req, res, next) {
  const { titulo, autor } = req.body;
  if (typeof titulo !== "string" || !titulo.trim() || typeof autor !== "string" || !autor.trim())
    return res.status(400).json({ erro: "É necessário indicar titulo e autor" });
  next();
}

app.get("/", (req, res) => res.json({ mensagem: "API com middleware" }));
app.post("/api/books", autenticar, validarLivro, (req, res) =>
  res.status(201).json({ mensagem: "Livro validado", livro: req.body })
);
app.listen(3000, () => console.log("EX08 em http://localhost:3000"));
