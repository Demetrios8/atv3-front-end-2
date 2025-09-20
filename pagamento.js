function calcularTotal(precoUnitario, quantidade) {
  return precoUnitario * quantidade;
}

function aplicarDesconto(valorTotal) {
  if (valorTotal > 100) {
    return valorTotal * 0.90;
  } else {
    return valorTotal;
  }
}

function exibirResumo(preco, qtd, total, totalComDesconto) {
  console.log("--- Resumo da Compra ---");
  console.log(`Preço unitário: R$ ${preco.toFixed(2)}`);
  console.log(`Quantidade: ${qtd}`);
  console.log(`Valor total da compra: R$ ${total.toFixed(2)}`);
  console.log(`Valor final com desconto: R$ ${totalComDesconto.toFixed(2)}`);
}

const precoInput = prompt("Digite o preço unitário do produto:");
const quantidadeInput = prompt("Digite a quantidade comprada:");

const precoProduto = parseFloat(precoInput);
const quantidadeComprada = parseInt(quantidadeInput);

const totalSemDesconto = calcularTotal(precoProduto, quantidadeComprada);
const totalComDesconto = aplicarDesconto(totalSemDesconto);

exibirResumo(precoProduto, quantidadeComprada, totalSemDesconto, totalComDesconto);
