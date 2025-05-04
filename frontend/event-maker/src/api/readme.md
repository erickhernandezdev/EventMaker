# Carpeta para Peticiones API

Esta carpeta contiene los archivos encargados de realizar peticiones HTTP al backend usando `Axios`. Cada archivo dentro de esta carpeta debe estar relacionado con una entidad del sistema (por ejemplo: personas, salas, eventos, etc.).

## Estructura Esperada

Cada archivo define funciones que interactúan con los endpoints del backend correspondientes a una entidad. Un archivo típico, como `personasRequest.js`, contiene lo siguiente:

### Ejemplo: `personasRequest.js` (ver en la rama de superuser)

```js
// Instancia de axios con una configuración base
import axios from "./axiosInstance";

// Función que obtiene todas las personas desde el backend
export async function getAllPersonas() {
  console.log("Solicitud recibida:");
  // Solicitud GET al endpoint `/personas` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axios.get("/personas");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Aquí se agregan el resto de métodos para las peticiones a la API
// relacionadas, en este caso con personas
