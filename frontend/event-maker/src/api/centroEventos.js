// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todos los centros desde el backend
export async function getAllCentros() {
  console.log("Solicitud recibida:");
  // Solicitud GET al endpoint `/centros` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axiosInstance.get("/centros");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que agrega un nuevo centro en la base
export async function insertCentro(datosCentro) {
  // Se recibe un objeto con los datos del nuevo centro
  console.log("Solicitud recibida:");
  // Solicitud POST al endpoint `/centros` del backend
  const response = await axiosInstance.post("/centros", datosCentro);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que actualiza los datos de un centro en la base
export async function updateCentro(idCentro, nuevosDatos) {
  console.log("Solicitud recibida:");
  // Solicitud PUT al endpoint `/centros` del backend
  const response = await axiosInstance.put(`/centros/${idCentro}`, nuevosDatos);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un centro de la base
export async function deleteCentro(idCentro) {
  console.log("Solicitud recibida: Borrar centro");
  console.log("ID del centro a eliminar (estamos en api front):", idCentro);
  // Solicitud DELETE al endpoint `/centros` del backend
  const response = await axiosInstance.delete(`/centros/${idCentro}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Funcion para busqueda de centros.
export const buscarCentros = async (q) => {
  try {
    const response = await axiosInstance.get(`/centros/search?q=${encodeURIComponent(q)}`);
    return response.data;
  } catch (err) {
    console.error("Error al buscar centros:", err);
    throw err;
  }
};

// Funcion para filtrar los centros.
export const filtrarCentros = async (filtro) => {
  try {
    const response = await axiosInstance.get(`/centros/filter?status=${encodeURIComponent(filtro)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar centros:", err);
    throw err;
  }
};
