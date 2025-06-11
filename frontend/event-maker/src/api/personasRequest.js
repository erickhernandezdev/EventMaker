// Instancia de axios con una configuracion base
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

// Get by id.
export async function getPersonaById(id) {
  try {
    const response = await axios.get(`/personas/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener la persona con ID ${id}:`, error);
    return null;
  }
}

