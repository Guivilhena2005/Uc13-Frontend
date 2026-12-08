let filaDeEspera = 0;

filaDeEspera = filaDeEspera + 1;
console.log(`Clientes esperando: ${filaDeEspera}`);

filaDeEspera = filaDeEspera + 1;
console.log(`Clientes esperando: ${filaDeEspera}`);

filaDeEspera = filaDeEspera + 1;
console.log(`Clientes esperando: ${filaDeEspera}`);

filaDeEspera = filaDeEspera - 1;
console.log(`Clientes esperando: ${filaDeEspera}`);

const tempoPorCorte = 30;

const esperaEstimada = filaDeEspera * tempoPorCorte;

console.log(`Espera estimada: ${esperaEstimada} minutos`);


// Aula 10 — Atividade 2: aberta ou fechada?
function estaAberta(hora, diaDaSemana) {
  if (diaDaSemana === "domingo") return false;
  if (hora >= 9 && hora <= 18) return true;
  return false;
}
const testesHorario = [{ dia: "terça", hora: 10 }, { dia: "terça", hora: 20 }, { dia: "sábado", hora: 9 }, { dia: "domingo", hora: 11 }];
testesHorario.forEach(({ dia, hora }) => {
  const status = estaAberta(hora, dia) ? "Aberta agora" : "Fechada agora";
  console.log(`${dia}, às ${hora}h: ${status}`);
});
