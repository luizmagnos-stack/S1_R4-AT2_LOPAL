let valor, desconto, cashback;

valor = Number(prompt("Digite o valor da compra:"));

if (isNaN(valor)) {
    \alert("Você não digitou um número");

} else if (valor >= 150) {
    desconto = valor - (valor * 2 / 100)
    alert(`A sua compra deu o valor de ${valor} reais e será descontado ${valor - desconto} um valor e tera um valor novo ${desconto}`);

} else {
    cashback = valor * 2 / 100;
    alert(`A sua compra não ultrapassou os ${valor} reais, então voce recebera um cashback no valor de: ${cashback}`);
}



