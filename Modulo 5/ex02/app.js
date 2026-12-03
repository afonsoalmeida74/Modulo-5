// EX02 — Operações básicas de leitura e escrita de ficheiros.
const fs = require("node:fs/promises");
const caminho = require("node:path").join(__dirname, "notas.txt");

async function executar() {
  const [operacao, ...args] = process.argv.slice(2);
  try {
    switch (operacao) {
      case "ler":
        console.log(await fs.readFile(caminho, "utf8"));
        break;
      case "escrever":
        await fs.writeFile(caminho, args.join(" "), "utf8");
        console.log("Ficheiro escrito.");
        break;
      case "atualizar":
        await fs.appendFile(caminho, `\n${args.join(" ")}`, "utf8");
        console.log("Conteúdo acrescentado.");
        break;
      case "eliminar":
        await fs.unlink(caminho);
        console.log("Ficheiro eliminado.");
        break;
      default:
        console.log("Comandos: ler | escrever <texto> | atualizar <texto> | eliminar");
    }
  } catch (erro) {
    if (erro.code === "ENOENT") console.error("O ficheiro ainda não existe.");
    else console.error("Erro:", erro.message);
    process.exitCode = 1;
  }
}
executar();
