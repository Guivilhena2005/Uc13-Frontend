const nomePersonal = "Marina Alves"; // const porque o nome não será alterado
const cref = "CREF-000000-G/MG"; // const porque o registro profissional é fixo
let alunosAtivos = 18; // let porque a quantidade de alunos pode mudar
const precoPlanoBasico = 150; // const porque o preço será fixo neste exemplo
const atendeDomicilio = true; // const porque a informação não será alterada neste exemplo
let alunosNovosNesteMes = 3; // let porque essa quantidade pode aumentar
const totalRecebidoNoMes = alunosAtivos * precoPlanoBasico; // const porque o total é calculado e não será reatribuído

console.log(`Personal: ${nomePersonal}`);
console.log(`CREF: ${cref}`);
console.log(`Alunos ativos: ${alunosAtivos}`);
console.log(`Plano básico: R$ ${precoPlanoBasico}`);
console.log(`Atende a domicílio: ${atendeDomicilio}`);
console.log(`Alunos novos neste mês: ${alunosNovosNesteMes}`);
console.log(`Total recebido no mês: R$ ${totalRecebidoNoMes}`);