// Dados da Padaria
const nomePadaria = "Padaria Pão Quente";
const anoFundacao = 1998;
const aceitaEncomendas = true;
const precoPaoFrances = 0.75;
const horarioAbertura = "06:00";

// Apresentação com template literal
const apresentacao = `${nomePadaria}, desde ${anoFundacao}. Abrimos às ${horarioAbertura}.`;

// Variáveis
let promocaoDoDia = null;
let encomendaPendente;

// Apresentação
console.log(apresentacao);

// Conferindo os tipos
console.log(typeof nomePadaria);
console.log(typeof anoFundacao);
console.log(typeof aceitaEncomendas);
console.log(typeof precoPaoFrances);
console.log(typeof horarioAbertura);
console.log(typeof promocaoDoDia);
console.log(typeof encomendaPendente);


// Aula 10 — Atividade 1: as contas do balcão
const precoPao = 0.75;
const quantidade = 14;
const total = precoPao * quantidade;
const valorPago = 20;
const troco = valorPago - total;
const duziasCompletas = Math.floor(quantidade / 12);
const paesQueSobram = quantidade % 12;
const faltamParaDuzia = 12 - paesQueSobram;
const mensagemDuzia = paesQueSobram === 0 ? "Dúzia fechada!" : `Faltam ${faltamParaDuzia} pães para fechar a dúzia`;
console.log("Total:", `R$ ${total.toFixed(2)}`);
console.log("Troco:", `R$ ${troco.toFixed(2)}`);
console.log(`${duziasCompletas} dúzia(s) completa(s) e sobram ${paesQueSobram} pães.`);
console.log(mensagemDuzia);
console.log("Teste com 24 pães:", 24 % 12 === 0 ? "Dúzia fechada!" : `Faltam ${12 - (24 % 12)} pães para fechar a dúzia`);
