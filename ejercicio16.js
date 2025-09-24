// Función que devuelve una promesa
function obtenerDatos() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const exito = true; // Cambia a false para simular error
      if (exito) {
        resolve("Datos obtenidos correctamente");
      } else {
        reject("Error al obtener los datos");
      }
    }, 2000);
  });
}

// Función async que reemplaza el uso de .then/.catch
async function ejecutar() {
  try {
    const resultado = await obtenerDatos(); // espera a que la promesa se resuelva
    console.log("Async/Await:", resultado);
  } catch (error) {
    console.error("Async/Await:", error);
  }
}

ejecutar();
