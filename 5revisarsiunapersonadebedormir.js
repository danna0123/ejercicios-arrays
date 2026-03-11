function horasDormidas(horas){
if(horas >= 8){
return "descanso suficiente"
}

return "necesitas dormir mas"
}

function revisarSueno(){
let mensaje = horasDormidas(6)

console.log(mensaje)
}

revisarSueno()