// EX05 — Primeira API Express: GET, JSON, códigos de estado e health check.
const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => res.status(200).json({ mensagem: "A minha primeira API Express" }));
app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));
app.get("/api/hello", (req, res) => res.status(200).json({ mensagem: "Olá!" }));
app.use((req, res) => res.status(404).json({ erro: "Rota não encontrada" }));

app.listen(3000, () => console.log("EX05 em http://localhost:3000"));
