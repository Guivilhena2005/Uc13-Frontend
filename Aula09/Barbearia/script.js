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