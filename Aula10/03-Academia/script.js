// Aula 10 — Academia PowerFit | formulário da Aula 5
function validarIdade(idade) {
  return Number(idade) >= 16;
}
function validarPlano(plano) {
  return plano === "mensal" || plano === "trimestral" || plano === "anual";
}
function exibirMensagem(tipo, texto) {
  if (tipo === "sucesso") console.log(`✅ ${texto}`);
  else if (tipo === "erro") console.log(`❌ ${texto}`);
  else console.log(`ℹ️ ${texto}`);
}
[15, 16, "17"].forEach(idade => exibirMensagem(validarIdade(idade) ? "sucesso" : "erro", `Idade ${idade}: ${validarIdade(idade)}`));
["mensal", "anual", "Mensal"].forEach(plano => exibirMensagem(validarPlano(plano) ? "sucesso" : "erro", `Plano ${plano}: ${validarPlano(plano)}`));
// "Mensal" é recusado porque a comparação estrita diferencia maiúsculas de minúsculas.

const formulario = document.querySelector("form");
if (formulario) {
  formulario.addEventListener("submit", event => {
    const nascimento = document.querySelector("#nascimento")?.value;
    let idade = NaN;
    if (nascimento) {
      const hoje = new Date();
      const dataNascimento = new Date(`${nascimento}T00:00:00`);
      idade = hoje.getFullYear() - dataNascimento.getFullYear();
      const aindaNaoFezAniversario = hoje.getMonth() < dataNascimento.getMonth() || (hoje.getMonth() === dataNascimento.getMonth() && hoje.getDate() < dataNascimento.getDate());
      if (aindaNaoFezAniversario) idade--;
    }
    const plano = document.querySelector('input[name="plano"]:checked')?.value;
    if (!validarIdade(idade) || !validarPlano(plano)) {
      event.preventDefault();
      alert("Confira a idade (mínimo 16 anos) e selecione um plano válido.");
    }
  });
}
