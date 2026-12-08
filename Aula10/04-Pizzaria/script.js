// Aula 10 — Pizzaria Forno de Minas | formulário da Aula 5
function fretePorBairro(bairro) {
  switch (bairro) {
    case "Centro": return 0;
    case "Savassi":
    case "Funcionários": return 5;
    case "Pampulha": return 10;
    default: return "consulte pelo telefone";
  }
}
function calcularPedido(quantidade, precoPizza, bairro) {
  const frete = fretePorBairro(bairro);
  if (typeof frete !== "number") return frete;
  return quantidade * precoPizza + frete;
}
["Centro", "Savassi", "Pampulha", "Bairro desconhecido"].forEach(bairro => {
  const total = calcularPedido(2, 45, bairro);
  console.log(`${bairro}: ${typeof total === "number" ? `R$ ${total.toFixed(2)}` : total}`);
});
