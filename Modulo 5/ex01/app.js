// EX01 — Primeiro programa Node.js: recebe argumentos da linha de comandos.
const [comando, ...args] = process.argv.slice(2);

if (!comando) {
  console.log("Utilização: node app.js <ola|somar|ajuda> [argumentos]");
  process.exit(0);
}

switch (comando) {
  case "ola":
    console.log(`Olá, ${args[0] || "utilizador"}!`);
    break;
  case "somar": {
    const numeros = args.map(Number);
    if (numeros.length < 2 || numeros.some(Number.isNaN)) {
      console.log("Utilização: node app.js somar <numero1> <numero2> [...]");
    } else {
      console.log("Resultado:", numeros.reduce((a, b) => a + b, 0));
    }
    break;
  }
  case "ajuda":
    console.log("Comandos: ola <nome>, somar <n1> <n2> [...], ajuda");
    break;
  default:
    console.log(`Comando desconhecido: ${comando}`);
}
