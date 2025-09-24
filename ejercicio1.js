function miFuncion(texto) {
  let contador = { a: 0, e: 0, i: 0, o: 0, u: 0 };

  for (let letra of texto.toLowerCase()) {
    if (contador.hasOwnProperty(letra)) {
      contador[letra]++;
    }
  }

  return contador;
}

let obj = miFuncion("euforia");
console.log(obj); // { a: 1, e: 1, i: 1, o: 1, u: 1 }
