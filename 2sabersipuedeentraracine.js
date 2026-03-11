function puedeEntrar(edad){
if(edad >= 18){
return true
}

return false
}

function mensajeEntrada(resultado){
if(resultado){
return "puedes entrar al cine"
}

return "no puedes entrar al cine"
}

function revisarEntrada(){
let resultado = puedeEntrar(20)
let mensaje = mensajeEntrada(resultado)

console.log(mensaje)
}

revisarEntrada()