function miFuncion(callback) {
  setTimeout(() => {
    callback();
  }, 2000); // 2 segundos
}

miFuncion(() => {
  console.log("Ejecutando callback después de 2 segundos");
});
