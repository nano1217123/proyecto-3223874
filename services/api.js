//refactorizacion del proyecto
z
function manejarError(error) {
  console.error("Error en la API:", error.message);
}

function obtenerDatos() {
  try {
    throw new Error("Fallo en la conexión");
  } catch (error) {
    manejarError(error);
  }
}

obtenerDatos();
