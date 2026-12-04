
const diaria = 180;
const quantidadeNoites = "3";
const quantidadeHospedes = "2";

const noites = Number(quantidadeNoites);
const hospedes = Number(quantidadeHospedes);

const valorTotal = diaria * noites;
const valorPorHospede = valorTotal / hospedes;

const mensagem = `${noites} noites para ${hospedes} hóspedes: R$ ${valorTotal} (R$ ${valorPorHospede} por pessoa)`;

console.log(mensagem);
