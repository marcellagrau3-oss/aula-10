let quantidadeDelitros // entrda - input
let preçoDoLitro // entrada - input
let valorTotal // saída = output

quantidadeDelitros = prompt("Informe a quantidade de litros consumidos");
preçoDoLitro = prompt("Informe o preço do litro");

quantidadeDelitros= parseFloat(quantidadeDelitros);
preçoDoLitro = parseFloat(preçoDoLitro);

valorTotal = parseFloat(quantidadeDelitros) * parseFloat(preçoDoLitro);

alert("O valor total gasto para abastecer a frota é de R$ " + valorTotal);