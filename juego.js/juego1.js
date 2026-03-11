function generarNumero() {
  let numero = Math.floor(Math.random() * 3) + 1
  return numero
}

function revisarIntento(intento, numero) {

  switch (intento) {

    case 1:
      if (numero === 1) {
        return "ganaste elegiste el numero correcto"
      }
      return "fallaste el numero era " + numero

    case 2:
      if (numero === 2) {
        return "ganaste elegiste el numero correcto"
      }
      return "fallaste el numero era " + numero

    case 3:
      if (numero === 3) {
        return "ganaste elegiste el numero correcto"
      }
      return "fallaste el numero era " + numero

    default:
      return "elige un numero del 1 al 3"
  }
}

function jugar() {

  let numeroSecreto = generarNumero()

  let intentoJugador = 2

  let resultado = revisarIntento(intentoJugador, numeroSecreto)

  console.log("tu numero fue", intentoJugador)
  console.log(resultado)
}

jugar()