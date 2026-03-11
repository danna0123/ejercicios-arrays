function calcularPromedio(nota1,nota2){
let promedio = (nota1 + nota2) / 2
return promedio
}

function aprobo(promedio){
if(promedio >= 3){
return true
}

return false
}

function mostrarResultado(){
let promedio = calcularPromedio(4,2)
let resultado = aprobo(promedio)

console.log("promedio", promedio)
console.log("aprobo", resultado)
}

mostrarResultado()