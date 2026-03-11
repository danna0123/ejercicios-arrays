function calcularSaldo(dinero,gasto){
let saldo = dinero - gasto

if(saldo >= 0){
return saldo
}

return 0
}

function mensajeSaldo(saldo){
if(saldo > 0){
return "te queda dinero"
}

return "no tienes dinero"
}

function mostrarResultado(){
let saldo = calcularSaldo(100, 40)
let mensaje = mensajeSaldo(saldo)

console.log("saldo", saldo)
console.log(mensaje)
}

mostrarResultado()