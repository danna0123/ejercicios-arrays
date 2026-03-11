function calcularPasos(pasos){
if(pasos >= 10000){
return "meta cumplida"
}

return "camina mas"
}

function revisarPasos(){
let resultado = calcularPasos(7000)

console.log(resultado)
}

revisarPasos()