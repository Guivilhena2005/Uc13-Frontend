const nomeRestaurante = "Sabor Caseiro";
const pratoDoDia = "Frango com quiabo";
let clientesHoje = 0;
clientesHoje = 5;
let precoMarmita = 22;
precoMarmita = 24;

console.log(`Hoje: ${pratoDoDia}`);
console.log(`Restaurante: ${nomeRestaurante}`);
console.log(`Clientes hoje: ${clientesHoje}`);
console.log(`Preço da marmita: R$ ${precoMarmita}`);


// Aula 10 — Atividade 7: correção dos cinco defeitos de lógica
// 1) validarNome devolvia o contrário: true agora significa nome válido.
function validarNome(nome) { return nome.trim().length >= 3; }
// 2) a atribuição (=) foi trocada por comparação estrita (===).
function validarPessoas(pessoas) { const quantidade = Number(pessoas); return quantidade >= 1 && quantidade <= 10; }
// 3) a condição mais específica (6 ou mais) vem antes da condição >= 2.
// 4) existe retorno padrão para quantidades fora das faixas.
function tipoDeMesa(pessoas) {
  if (pessoas >= 6 && pessoas <= 10) return "mesa grande";
  if (pessoas >= 2 && pessoas <= 5) return "mesa pequena";
  if (pessoas === 1) return "mesa individual";
  return "quantidade inválida";
}
// 5) o resultado do ternário agora é devolvido com return.
function confirmarReserva(codigo) { return codigo === "0" ? "inválido" : "confirmado"; }
[["Nome Ana", validarNome("Ana")], ["Nome Al", validarNome("Al")], ["1 pessoa", validarPessoas(1)], ["11 pessoas", validarPessoas(11)], ["Mesa para 2", tipoDeMesa(2)], ["Mesa para 6", tipoDeMesa(6)], ["Código 0", confirmarReserva("0")], ["Código 123", confirmarReserva("123")]].forEach(([rotulo, resultado]) => console.log(rotulo, "→", resultado));
