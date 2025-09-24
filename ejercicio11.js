function paso1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Paso 1 completado");
    }, 1000);
  });
}

function paso2(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(resultadoAnterior + " → Paso 2 completado");
    }, 1000);
  });
}

function paso3(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(resultadoAnterior + " → Paso 3 completado");
    }, 1000);
  });
}

// Encadenamiento
paso1()
  .then((resultado1) => paso2(resultado1))
  .then((resultado2) => paso3(resultado2))
  .then((resultadoFinal) => {
    console.log("Resultado final:", resultadoFinal);
  });
