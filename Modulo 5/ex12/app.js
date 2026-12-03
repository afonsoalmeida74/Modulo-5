// EX12 — Registo e login com bcrypt. Utilizadores guardados em memória.
// O endpoint de registo segue o enunciado: POST /api/auth/register.
const express = require("express");
const bcrypt = require("bcryptjs");
const app = express();
app.use(express.json());
const utilizadores = [];
let proximoId = 1;

app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ erro: "DADOS_EM_FALTA", mensagem: "Preenche username, email e password." });
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ erro: "EMAIL_INVALIDO", mensagem: "O email não é válido." });
    if (typeof password !== "string" || password.length < 8)
      return res.status(400).json({ erro: "PASSWORD_CURTA", mensagem: "A password deve ter pelo menos 8 caracteres." });
    const normalizado = email.toLowerCase();
    if (utilizadores.some(u => u.email === normalizado))
      return res.status(409).json({ erro: "EMAIL_EXISTENTE", mensagem: "Já existe uma conta com este email." });

    const passwordHash = await bcrypt.hash(password, 12);
    utilizadores.push({ id: proximoId++, username, email: normalizado, passwordHash });
    res.status(201).json({ mensagem: "Utilizador registado." });
  } catch {
    res.status(500).json({ erro: "ERRO_INTERNO", mensagem: "Ocorreu um erro interno." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ erro: "DADOS_EM_FALTA", mensagem: "Indica email e password." });
    const utilizador = utilizadores.find(u => u.email === String(email).toLowerCase());
    if (!utilizador || !(await bcrypt.compare(password, utilizador.passwordHash)))
      return res.status(401).json({ erro: "CREDENCIAIS_INVALIDAS", mensagem: "Email ou password incorretos." });
    res.status(200).json({
      mensagem: "Login efetuado com sucesso.",
      utilizador: { id: utilizador.id, username: utilizador.username, email: utilizador.email }
    });
  } catch {
    res.status(500).json({ erro: "ERRO_INTERNO", mensagem: "Ocorreu um erro interno." });
  }
});
app.listen(3000, () => console.log("EX12 em http://localhost:3000"));
