// Aula 10 — Banda Os Decibéis | modo palco
const botaoPalco = document.querySelector("#botao-palco");
if (botaoPalco) {
  // Desafio extra: a preferência permanece depois de atualizar a página.
  const modoSalvo = localStorage.getItem("modoPalco") === "ativo";
  document.body.classList.toggle("modo-palco", modoSalvo);
  botaoPalco.textContent = modoSalvo ? "Sair do modo palco" : "Modo palco";
  botaoPalco.setAttribute("aria-pressed", String(modoSalvo));
  botaoPalco.addEventListener("click", function () {
    const ativo = document.body.classList.toggle("modo-palco");
    localStorage.setItem("modoPalco", ativo ? "ativo" : "inativo");
    botaoPalco.textContent = ativo ? "Sair do modo palco" : "Modo palco";
    botaoPalco.setAttribute("aria-pressed", String(ativo));
  });
}
