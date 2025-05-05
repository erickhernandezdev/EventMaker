// Instancia de axios con una configuracion base
import axios from "./axiosInstance";

// Función que obtiene todos los centros desde el backend
export async function getAllCentros() {
  console.log("Solicitud recibida:");
  // Solicitud GET al endpoint `/centros` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axios.get("/centros");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que agrega un nuevo centro en la base
export async function insertCentro(datosCentro) {
  // Se recibe un objeto con los datos del nuevo centro
  console.log("Solicitud recibida:");
  // Solicitud POST al endpoint `/centros` del backend
  const response = await axios.post("/centros", datosCentro);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que actualiza los datos de un centro en la base
export async function updateCentro(idCentro, nuevosDatos) {
  console.log("Solicitud recibida:");
  // Solicitud PUT al endpoint `/centros` del backend
  const response = await axios.put(`/centros/${idCentro}`, nuevosDatos);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un centro de la base
export async function deleteCentro(idCentro) {
  console.log("Solicitud recibida:");
  // Solicitud DELETE al endpoint `/centros` del backend
  const response = await axios.delete(`/centros/${idCentro}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}
