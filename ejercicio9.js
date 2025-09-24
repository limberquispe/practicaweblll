const miPromesa = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Éxito: la promesa se cumplió después de 3 segundos");
  }, 3000); // 3000 ms = 3 segundos
});

miPromesa.then((mensaje) => {
  console.log(mensaje);
});
