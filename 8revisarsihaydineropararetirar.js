function dineroRestante(dinero,precio){
let restante = dinero - precio
return restante
}

function puedeComprar(restante){
if(restante >= 0){
return true
}

return false
}

function comprar(){
let restante = dineroRestante(20,15)
let resultado = puedeComprar(restante)

console.log("dinero restante", restante)
console.log("puede comprar", resultado)
}

comprar()