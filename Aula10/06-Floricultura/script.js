// Aula 10 — Floricultura Jardim Secreto | base visual da Aula 6 + lógica da atividade
const nomeFloricultura = "Floricultura Jardim Secreto";
const temEstoque = true;
const cupom = null; // teste também com "FLOR10"
const diasParaDataEspecial = 3; // teste também com 10
console.log(nomeFloricultura);
temEstoque && diasParaDataEspecial < 7 && console.log("Faça já o seu pedido!");
console.log("Cupom:", cupom ?? "sem cupom");

function atualizarAvisos(estoque, dias, codigoCupom) {
  const aviso = estoque && dias < 7 ? "Faça já o seu pedido!" : "Consulte nossas opções de flores.";
  const cupomExibido = codigoCupom ?? "sem cupom";
  console.log(aviso, "| Cupom:", cupomExibido);
  return { aviso, cupom: cupomExibido };
}
atualizarAvisos(true, 10, "FLOR10");
