// Función con callback
function obtenerDatosConCallback(callback) {
  setTimeout(() => {
    const exito = true; // Cambia a false para simular error
    if (exito) {
      callback(null, "Datos obtenidos correctamente");
    } else {
      callback("Error al obtener los datos", null);
    }
  }, 2000);
}

// Convertir el callback en promesa
function obtenerDatosPromesa() {
  return new Promise((resolve, reject) => {
    obtenerDatosConCallback((error, resultado) => {
      if (error) {
        reject(error);   // rechaza si hay error
      } else {
        resolve(resultado); // resuelve si todo va bien
      }
    });
  });
}

// Uso de la promesa
obtenerDatosPromesa()
  .then((res) => console.log("Promesa:", res))
  .catch((err) => console.error("Promesa:", err));

