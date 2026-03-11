function asistencia(clases,asistidas){
let porcentaje = asistidas / clases
return porcentaje
}

function puedePresentar(porcentaje){
if(porcentaje >= 0.8){
return "puede presentar examen"
}

return "no puede presentar examen"
}

function revisar(){
let porcentaje = asistencia(10,8)
let mensaje = puedePresentar(porcentaje)

console.log(porcentaje)
console.log(mensaje)
}

revisar()