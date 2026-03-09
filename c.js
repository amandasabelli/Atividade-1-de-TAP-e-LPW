let preco = Number(prompt("Digite o preço do produto (R$):"));
let aVista = preco * 0.90; //10% de desconto
let parcelado = preco /3;

alert("Preço R$: " + preco.toFixed(2) +
"\ÀVista R$: " + aVista.toFixed(2)+
"\OU 3x de R$: " + parcelado.toFixed(2));