
const diaria = 180;
const quantidadeNoites = "3";
const quantidadeHospedes = "2";

const noites = Number(quantidadeNoites);
const hospedes = Number(quantidadeHospedes);

const valorTotal = diaria * noites;
const valorPorHospede = valorTotal / hospedes;

const mensagem = `${noites} noites para ${hospedes} hóspedes: R$ ${valorTotal} (R$ ${valorPorHospede} por pessoa)`;

console.log(mensagem);


// Aula 10 — Atividade 5: desconto por estadia
function calcularValorEstadia(noites) {
  const diaria = 180;
  let desconto = 0;
  if (noites >= 7) desconto = 0.15;
  else if (noites >= 3) desconto = 0.05;
  return noites * diaria * (1 - desconto);
}
[1, 3, 6, 7].forEach(noites => console.log(`${noites} noite(s): R$ ${calcularValorEstadia(noites).toFixed(2)}`));
