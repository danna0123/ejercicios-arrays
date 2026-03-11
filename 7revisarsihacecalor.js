function revisarTemperatura(temp){
if(temp > 28){
return "hace calor"
}

return "clima normal"
}

function mostrarClima(){
let mensaje = revisarTemperatura(30)

console.log(mensaje)
}

mostrarClima()