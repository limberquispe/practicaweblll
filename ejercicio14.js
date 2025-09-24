// Función que devuelve una promesa
function obtenerDatos() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Datos recibidos con éxito");
    }, 2000);
  });
}

// Convertir la promesa en función con callback
function obtenerDatosConCallback(callback) {
  obtenerDatos()
    .then((resultado) => callback(null, resultado)) // si todo va bien
    .catch((error) => callback(error));            // si hay error
}

// Uso con callback
obtenerDatosConCallback((error, datos) => {
  if (error) {
    console.error("Callback:", error);
  } else {
    console.log("Callback:", datos);
  }
});
