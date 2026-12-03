// EX10 — API Express ligada a SQLite: conexão, pool equivalente, queries parametrizadas.
// SQLite usa uma ligação local; better-sqlite3 gere essa ligação. Em bases de dados
// servidor (ex.: PostgreSQL), é habitual configurar um pool de ligações.
const express = require("express");
const Database = require("better-sqlite3");
const path = require("node:path");
const app = express();
app.use(express.json());

const db = new Database(path.join(__dirname, "../ex09/biblioteca.db"));
db.pragma("foreign_keys = ON");
db.exec(`
  CREATE TABLE IF NOT EXISTS authors (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE);
  CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL,
    author_id INTEGER NOT NULL, category_id INTEGER NOT NULL,
    publication_year INTEGER,
    FOREIGN KEY(author_id) REFERENCES authors(id),
    FOREIGN KEY(category_id) REFERENCES categories(id)
  );
`);

app.get("/api/books", (req, res) => {
  const livros = db.prepare(`
    SELECT books.id, books.title, authors.name AS author, categories.name AS category, books.publication_year
    FROM books
    JOIN authors ON authors.id = books.author_id
    JOIN categories ON categories.id = books.category_id
  `).all();
  res.json(livros);
});
app.get("/api/books/:id", (req, res) => {
  const livro = db.prepare("SELECT * FROM books WHERE id = ?").get(Number(req.params.id));
  if (!livro) return res.status(404).json({ erro: "Livro não encontrado" });
  res.json(livro);
});
app.post("/api/books", (req, res) => {
  const { title, author_id, category_id, publication_year } = req.body;
  if (!title || !author_id || !category_id) return res.status(400).json({ erro: "title, author_id e category_id são obrigatórios" });
  try {
    const info = db.prepare("INSERT INTO books (title, author_id, category_id, publication_year) VALUES (?, ?, ?, ?)")
      .run(title, author_id, category_id, publication_year ?? null);
    res.status(201).json(db.prepare("SELECT * FROM books WHERE id = ?").get(info.lastInsertRowid));
  } catch (e) { res.status(400).json({ erro: "Não foi possível inserir o livro" }); }
});
app.listen(3000, () => console.log("EX10 em http://localhost:3000"));
