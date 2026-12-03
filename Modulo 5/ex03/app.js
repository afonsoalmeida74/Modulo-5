// EX03 — Gestor de dados JSON (add, list, search, update, remove).
const fs = require("node:fs/promises");
const path = require("node:path");
const ficheiro = path.join(__dirname, "dados.json");

async function carregar() {
  try { return JSON.parse(await fs.readFile(ficheiro, "utf8")); }
  catch (e) { if (e.code === "ENOENT") return []; throw e; }
}
async function guardar(dados) {
  await fs.writeFile(ficheiro, JSON.stringify(dados, null, 2), "utf8");
}
async function main() {
  const [op, ...args] = process.argv.slice(2);
  const dados = await carregar();
  if (op === "add") {
    const nome = args.join(" ");
    if (!nome) return console.log("Indica um nome.");
    const novo = { id: Date.now().toString(), nome };
    dados.push(novo); await guardar(dados); console.log("Adicionado:", novo);
  } else if (op === "list") {
    console.table(dados);
  } else if (op === "search") {
    const termo = args.join(" ").toLowerCase();
    console.table(dados.filter(x => x.nome.toLowerCase().includes(termo)));
  } else if (op === "update") {
    const [id, ...nomePartes] = args;
    const item = dados.find(x => x.id === id);
    if (!item) return console.log("Registo não encontrado.");
    item.nome = nomePartes.join(" "); await guardar(dados); console.log("Atualizado.");
  } else if (op === "remove") {
    const restantes = dados.filter(x => x.id !== args[0]);
    if (restantes.length === dados.length) return console.log("Registo não encontrado.");
    await guardar(restantes); console.log("Removido.");
  } else {
    console.log("Comandos: add <nome> | list | search <termo> | update <id> <nome> | remove <id>");
  }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
