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

// ===== Aula 10 — Funções de validação do formulário de contato =====
function validarNome(nome) {
  return nome.trim().length >= 3;
}
function validarEmail(email) {
  return email.includes("@") && email.includes(".");
}
function validarMensagem(mensagem) {
  return mensagem.trim().length >= 20;
}
function exibirMensagem(tipo, texto) {
  if (tipo === "sucesso") console.log(`✅ ${texto}`);
  else if (tipo === "erro") console.log(`❌ ${texto}`);
  else console.log(`ℹ️ ${texto}`);
}
function prazoDeResposta(assunto) {
  switch (assunto) {
    case "suporte": return "até 4 horas";
    case "demonstracao": return "até 1 dia útil";
    case "parceria": return "até 3 dias úteis";
    default: return "assim que possível";
  }
}
exibirMensagem(validarNome("Ana Souza") ? "sucesso" : "erro", "Nome: Ana Souza");
exibirMensagem(validarNome("Al") ? "sucesso" : "erro", "Nome: Al");
exibirMensagem(validarEmail("ana@exemplo.com") ? "sucesso" : "erro", "E-mail: ana@exemplo.com");
exibirMensagem(validarEmail("ana.exemplo.com") ? "sucesso" : "erro", "E-mail: ana.exemplo.com");
exibirMensagem(validarMensagem("Oi!") ? "sucesso" : "erro", "Mensagem: Oi!");
exibirMensagem("info", `Suporte técnico: resposta em ${prazoDeResposta("suporte")}`);

// ===== Botão de tema claro / escuro =====
const botaoTema = document.querySelector("#botao-tema");
if (botaoTema) {
  botaoTema.addEventListener("click", function () {
    if (document.body.classList.contains("dark-mode")) {
      document.body.classList.remove("dark-mode");
      botaoTema.textContent = "Tema escuro";
    } else {
      document.body.classList.add("dark-mode");
      botaoTema.textContent = "Tema claro";
    }
  });
}

// ===== Envio do formulário: validação no navegador =====
const formularioContato = document.querySelector("#form-contato");
if (formularioContato) {
  formularioContato.addEventListener("submit", function (event) {
    const nome = document.querySelector("#nome")?.value ?? "";
    const email = document.querySelector("#email")?.value ?? "";
    const mensagem = document.querySelector("#mensagem")?.value ?? "";
    const assunto = document.querySelector("#assunto")?.value ?? "";
    const area = document.querySelector("#mensagem-contato");
    let erro = "";
    if (!validarNome(nome)) erro = "Informe um nome com pelo menos 3 caracteres.";
    else if (!validarEmail(email)) erro = "Informe um e-mail válido.";
    else if (!validarMensagem(mensagem)) erro = "A mensagem deve ter pelo menos 20 caracteres.";
    else if (assunto === "") erro = "Selecione o assunto da mensagem.";
    event.preventDefault();
    if (erro) {
      area.className = "alert alert-danger";
      area.textContent = erro;
      return;
    }
    area.className = "alert alert-success";
    area.textContent = `Mensagem validada! Prazo de resposta: ${prazoDeResposta(assunto)}.`;
    formularioContato.reset();
  });
}
