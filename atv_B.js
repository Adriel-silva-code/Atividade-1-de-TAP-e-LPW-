/* Elaborar um programa para uma pizzaria, o qual leia o valor total de
uma conta e quantos clientes vão pagá-la. Calcule e informe o valor a ser
pago por cliente. */

let valorTotal = Number(prompt("Digite o valor total da conta: "));
let numeroClientes = Number(prompt("Digite o número de clientes: "));

let valorPorCliente = valorTotal / numeroClientes;

alert("Valor a ser pago por cliente: " + valorPorCliente);