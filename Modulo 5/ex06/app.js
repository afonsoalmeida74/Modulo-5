// EX06 — API de livros com parâmetros de rota e query parameters.
const express = require("express");
const app = express();
const livros = [
  { id: 1, titulo: "Os Maias", autor: "Eça de Queirós" },
  { id: 2, titulo: "Mensagem", autor: "Fernando Pessoa" },
  { id: 3, titulo: "A Cidade e as Serras", autor: "Eça de Queirós" }
];

app.get("/api/books", (req, res) => {
  const termo = (req.query.autor || "").toLowerCase();
  const resultado = termo ? livros.filter(l => l.autor.toLowerCase().includes(termo)) : livros;
  res.status(200).json(resultado);
});
app.get("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ erro: "ID inválido" });
  const livro = livros.find(l => l.id === id);
  if (!livro) return res.status(404).json({ erro: "Livro não encontrado" });
  res.status(200).json(livro);
});
app.listen(3000, () => console.log("EX06 em http://localhost:3000"));
