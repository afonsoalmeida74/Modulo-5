// EX07 — CRUD completo em memória: GET, POST, PUT, PATCH e DELETE.
const express = require("express");
const app = express();
app.use(express.json());
let livros = [{ id: 1, titulo: "Os Maias", autor: "Eça de Queirós" }];
let proximoId = 2;

app.get("/api/books", (req, res) => res.status(200).json(livros));
app.get("/api/books/:id", (req, res) => {
  const livro = livros.find(l => l.id === Number(req.params.id));
  return livro ? res.json(livro) : res.status(404).json({ erro: "Livro não encontrado" });
});
app.post("/api/books", (req, res) => {
  const { titulo, autor } = req.body;
  if (typeof titulo !== "string" || !titulo.trim() || typeof autor !== "string" || !autor.trim())
    return res.status(400).json({ erro: "titulo e autor são obrigatórios" });
  const novo = { id: proximoId++, titulo: titulo.trim(), autor: autor.trim() };
  livros.push(novo);
  res.status(201).json(novo);
});
app.put("/api/books/:id", (req, res) => {
  const livro = livros.find(l => l.id === Number(req.params.id));
  if (!livro) return res.status(404).json({ erro: "Livro não encontrado" });
  const { titulo, autor } = req.body;
  if (typeof titulo !== "string" || !titulo.trim() || typeof autor !== "string" || !autor.trim())
    return res.status(400).json({ erro: "PUT exige titulo e autor" });
  livro.titulo = titulo.trim(); livro.autor = autor.trim();
  res.json(livro);
});
app.patch("/api/books/:id", (req, res) => {
  const livro = livros.find(l => l.id === Number(req.params.id));
  if (!livro) return res.status(404).json({ erro: "Livro não encontrado" });
  if (req.body.titulo !== undefined) {
    if (typeof req.body.titulo !== "string" || !req.body.titulo.trim()) return res.status(400).json({ erro: "titulo inválido" });
    livro.titulo = req.body.titulo.trim();
  }
  if (req.body.autor !== undefined) {
    if (typeof req.body.autor !== "string" || !req.body.autor.trim()) return res.status(400).json({ erro: "autor inválido" });
    livro.autor = req.body.autor.trim();
  }
  res.json(livro);
});
app.delete("/api/books/:id", (req, res) => {
  const tamanho = livros.length;
  livros = livros.filter(l => l.id !== Number(req.params.id));
  if (livros.length === tamanho) return res.status(404).json({ erro: "Livro não encontrado" });
  res.status(204).end();
});
app.listen(3000, () => console.log("EX07 em http://localhost:3000"));
