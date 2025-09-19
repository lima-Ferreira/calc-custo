const btnCalcular = document.querySelector(".calcular");
const btnClear = document.querySelector(".clear");
const custoTotal = document.querySelector(".custo-atual");
const resultText = document.querySelector(".result");

// Função para formatar valores em moeda brasileira
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Máscara para inputs enquanto o usuário digita
function aplicarMascaraMoeda(input) {
  input.addEventListener("input", () => {
    let valor = input.value.replace(/\D/g, "");
    valor = (parseFloat(valor) / 100).toFixed(2);
    input.value = parseFloat(valor).toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
    });
  });
}

// Aplicar máscara em todos os inputs
document.querySelectorAll("input[type='text']").forEach((input) => {
  aplicarMascaraMoeda(input);
});

function pegarValores() {
  const inputCompra = document
    .querySelector(".input-compra")
    .value.replace(/\./g, "")
    .replace(",", ".");
  const inputVenda = document
    .querySelector(".input-venda")
    .value.replace(/\./g, "")
    .replace(",", ".");
  const inputCusto = document
    .querySelector(".input-custo")
    .value.replace(/\./g, "")
    .replace(",", ".");

  calcularPreco(
    parseFloat(inputCompra),
    parseFloat(inputVenda),
    parseFloat(inputCusto)
  );
}

function calcularPreco(compra, venda, custoAnterior) {
  const valueCartao = document.querySelector("#cartao");
  const valueComissao = document.querySelector("#comissao");
  const cartao = parseFloat(valueCartao.value) / 100;
  const comissao = parseFloat(valueComissao.value) / 100;

  // Imposto sobre a diferença entre venda e compra
  const imposto = (venda - compra) * 0.0925;

  // Juros e comissão sobre a venda
  const jurosCartao = venda * cartao;
  const jurosComissao = venda * comissao;

  // Custo atual
  const custoAtual = custoAnterior + imposto + jurosCartao + jurosComissao;

  // Mostrar custo atual
  custoTotal.innerHTML = formatarMoeda(custoAtual);

  // Diferença entre venda e custo atual
  const diferenca = venda - custoAtual;

  if (custoAtual > venda) {
    custoTotal.style.color = "red";
    resultText.innerHTML = `<p style="color: red">Saldo Negativo: ${formatarMoeda(
      diferenca
    )}</p>`;
  } else {
    custoTotal.style.color = "green";
    resultText.innerHTML = `<p style="color: green">Saldo Positivo: ${formatarMoeda(
      diferenca
    )}</p>`;
  }
}

function handleClick() {
  pegarValores();
}

function limparCampos() {
  document.querySelectorAll("input[type='text']").forEach((input) => {
    input.value = "";
  });
  custoTotal.innerHTML = "";
  resultText.innerHTML = "";
  custoTotal.style.color = "";
}

btnCalcular.addEventListener("click", handleClick);
btnClear.addEventListener("click", limparCampos);
