// EX11 — Registo de utilizadores com validação e hashing da password.
const express = require("express");
const bcrypt = require("bcryptjs");
const app = express();
app.use(express.json());
const utilizadores = []; // Apenas em memória para este exercício.

app.post("/api/users/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ erro: "username, email e password são obrigatórios" });
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ erro: "Email inválido" });
    if (typeof password !== "string" || password.length < 8)
      return res.status(400).json({ erro: "A password deve ter pelo menos 8 caracteres" });
    if (utilizadores.some(u => u.email === email.toLowerCase()))
      return res.status(409).json({ erro: "Email já registado" });

    const passwordHash = await bcrypt.hash(password, 12);
    const utilizador = { id: utilizadores.length + 1, username, email: email.toLowerCase(), passwordHash };
    utilizadores.push(utilizador);
    res.status(201).json({ id: utilizador.id, username, email: utilizador.email });
  } catch {
    res.status(500).json({ erro: "Erro interno" });
  }
});
app.listen(3000, () => console.log("EX11 em http://localhost:3000"));
