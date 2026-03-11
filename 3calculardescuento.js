function calcularPrecio(precio){
let descuento = 0

if(precio > 100){
descuento = precio * 0.2
}

return precio - descuento
}

function mensajeCompra(total){
if(total < 100){
return "compra economica"
}

return "compra grande"
}

function mostrarCompra(){
let total = calcularPrecio(150)
let mensaje = mensajeCompra(total)

console.log("total", total)
console.log(mensaje)
}

mostrarCompra()