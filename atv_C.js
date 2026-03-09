/* Elaborar um programa para uma loja, o qual leia o preço de um produto e
informe as opções de pagamento da loja. Calcule e informe o valor para
pagamento à vista com 10% de desconto e o valor em 3x. */

let precoProduto = Number(prompt("Digite o preço do produto: "));

let ValorAvista = precoProduto * 0.9;
let valorParcelado = precoProduto / 3;

alert("Valor para pagamento à vista com 10% de desconto: " + ValorAvista);
alert("Valor para pagamento em 3x: " + valorParcelado);