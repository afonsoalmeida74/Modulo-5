-- EX09 — Base de dados de uma biblioteca (SQLite).
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS authors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author_id INTEGER NOT NULL,
  category_id INTEGER NOT NULL,
  publication_year INTEGER,
  FOREIGN KEY (author_id) REFERENCES authors(id),
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

INSERT INTO authors (name) VALUES ('Eça de Queirós');
INSERT INTO categories (name) VALUES ('Romance');
INSERT INTO books (title, author_id, category_id, publication_year)
VALUES ('Os Maias', 1, 1, 1888);
