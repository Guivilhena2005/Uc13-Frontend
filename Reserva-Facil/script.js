// script.js — o primeiro JavaScript do ReservaFácil. 
// Por enquanto, tudo aparece no Console do DevTools (F12 → Console). 
  
// ===== Dados do produto: constantes, porque não mudam =====

const nomeSistema = "ReservaFácil";
const versao = "1.0.0";
const anoDesenvolvimento = 2026;
const possuiLogin = true;
const quantidadeFuncionalidades = 6;
const precoPorSala = 49.9
const descricao = `${nomeSistema} v${versao} — desenvolvido em ${anoDesenvolvimento}`; 

// ===== Mostrando no Console ===== 
console.log(descricao);
console.log("Funcionalidades:", quantidadeFuncionalidades); 
console.log(`Plano escola: R$ ${precoPorSala} por sala, ao mês`);

// ===== Conferindo os tipos ===== 

console.log(typeof nomeSistema);
console.log(typeof anoDesenvolvimento);
console.log(typeof precoPorSala)
console.log(typeof possuiLogin);

// ===== let: um valor que muda ===== 
let salasReservadasHoje = 0; 
salasReservadasHoje = salasReservadasHoje + 1; 
salasReservadasHoje = salasReservadasHoje + 1; 
console.log(`Salas reservadas hoje: ${salasReservadasHoje}`); 

// ===== Conversão de tipos ===== 

const quantidadeDigitada= "3" ; // o que vem de um formulário é sempre string
console.log(quantidadeDigitada + 1);
console.log(Number(quantidadeDigitada) + 1);
console.log(parseInt(quantidadeDigitada) + 1);
console.log(parseInt("12 salas"))
console.log(parseFloat("49.90"))
console.log(Number("doze"))
console.log(String(anoDesenvolvimento) + "!");
console.log(Boolean("") , Boolean("sim"));

// ===== null e undefined ===== 
let proximaReserva = null; // ainda não existe, e isso foi decidido 
let responsavel; // declarada, mas sem valor nenhum 
console.log(proximaReserva, responsavel); 
console.log(typeof proximaReserva, typeof responsavel); 