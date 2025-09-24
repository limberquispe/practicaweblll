function paso1() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Paso 1 completado"), 1000);
  });
}

function paso2(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(resultadoAnterior + " → Paso 2 completado"), 1000);
  });
}

function paso3(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(resultadoAnterior + " → Paso 3 completado"), 1000);
  });
}

// Encadenamiento de promesas
paso1()
  .then((res1) => {
    return paso2(res1);
  })
  .then((res2) => {
    return paso3(res2);
  })
  .then((resFinal) => {
    console.log("Resultado final:", resFinal);
  })
  .catch((err) => console.error(err));
