// Aula 10 — Escola de Idiomas Fala Mundo | validação no envio do formulário
function validarNome(nome) { return nome.trim().length >= 3; }
function validarEmail(email) { return email.includes("@") && email.includes("."); }
function exibirMensagem(tipo, texto) {
  const area = document.querySelector("#mensagem-formulario");
  if (!area) return;
  area.className = `alert alert-${tipo === "sucesso" ? "success" : "danger"}`;
  area.textContent = texto;
}
const formularioMatricula = document.querySelector("#form-matricula");
if (formularioMatricula) {
  formularioMatricula.addEventListener("submit", function (event) {
    const nome = document.querySelector("#nome")?.value ?? "";
    const email = document.querySelector("#email")?.value ?? "";
    const idioma = document.querySelector("#idioma")?.value ?? "";
    if (!validarNome(nome)) {
      event.preventDefault();
      exibirMensagem("erro", "Informe seu nome completo com pelo menos 3 caracteres.");
      document.querySelector("#nome")?.focus();
      return;
    }
    if (!validarEmail(email)) {
      event.preventDefault();
      exibirMensagem("erro", "Informe um e-mail válido.");
      document.querySelector("#email")?.focus();
      return;
    }
    const nivel = document.querySelector('input[name="nivel"]:checked')?.value ?? "";
    if (idioma === "") {
      event.preventDefault();
      exibirMensagem("erro", "Selecione o idioma de interesse.");
      document.querySelector("#idioma")?.focus();
      return;
    }
    if (nivel === "") {
      event.preventDefault();
      exibirMensagem("erro", "Selecione seu nível de conhecimento.");
      document.querySelector("#nunca-estudei")?.focus();
      return;
    }
    event.preventDefault();
    exibirMensagem("sucesso", `Matrícula recebida! Em breve entraremos em contato sobre o curso de ${idioma}.`);
    formularioMatricula.reset();
  });
}
