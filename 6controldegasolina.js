function gasolinaRestante(total, uso){
let restante = total - uso
return restante
}

function avisoGasolina(restante){
if(restante < 10){
return "necesitas gasolina"
}

return "gasolina suficiente"
}

function revisarGasolina(){
let restante = gasolinaRestante(40,35)
let aviso = avisoGasolina(restante)

console.log(restante)
console.log(aviso)
}

revisarGasolina()