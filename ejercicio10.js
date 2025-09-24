function saludar(nombre, callback) {
  console.log("Hola " + nombre);
  callback();
}

saludar("Ana", () => {
  console.log("Callback ejecutado después del saludo");
});
