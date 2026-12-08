// Aula 10 — Oficina Pé na Estrada | formulário da Aula 5
function validarPlaca(placa) {
  const valor = placa.trim();
  if (valor.includes("-") || valor.includes(" ")) return { valida: false, motivo: "A placa não pode conter hífen nem espaço." };
  if (valor.length !== 7) return { valida: false, motivo: "A placa deve ter exatamente 7 caracteres." };
  if (valor !== valor.toUpperCase()) return { valida: false, motivo: "A placa deve estar em letras maiúsculas." };
  return { valida: true, motivo: "Placa válida." };
}
["ABC-1234", "abc1d23", "ABC1D2", "ABC1D23"].forEach(placa => {
  const resultado = validarPlaca(placa);
  console.log(`${placa}: ${resultado.motivo}`);
});
const campoPlaca = document.querySelector("#placa");
if (campoPlaca) {
  campoPlaca.addEventListener("input", () => {
    const resultado = validarPlaca(campoPlaca.value);
    campoPlaca.setCustomValidity(resultado.valida ? "" : resultado.motivo);
  });
}
