let valorConta = Number ( prompt(" Digite o valor total da conta (R$):"));
let clientes = Number ( prompt(" Digite o número de clientes :"));
let valorPorClientes = valorConta / clientes;

alert ( " Valor da conta R$:" + valorConta.toFixed(2) + 
"\numero de clientes:" + clientes + 
"\Valor por clientes R$:" + valorPorClientes.toFixed(2));