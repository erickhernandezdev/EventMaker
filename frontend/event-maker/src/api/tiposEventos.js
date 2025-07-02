// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todos los tiposEventos desde el backend
export async function getAllTiposEventos() {
  // Solicitud GET al endpoint `/tiposEventos` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axiosInstance.get("/tiposEventos");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que agrega un nuevo TipoEvento en la base
export async function insertTipoEvento(datosTipoEvento) {
  // Se recibe un objeto con los datos del nuevo TipoEvento
  // Solicitud POST al endpoint `/tiposEventos` del backend
  const response = await axiosInstance.post("/tiposEventos", datosTipoEvento);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que actualiza los datos de un TipoEvento en la base
export async function updateTipoEvento(datosTipoEvento, nuevosDatos) {
  // Solicitud PUT al endpoint `/tiposEventos` del backend
  const response = await axiosInstance.put(
    `/tiposEventos/${datosTipoEvento}`,
    nuevosDatos
  );
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un TipoEvento de la base
export async function deleteTipoEvento(idTipoEvento) {
  // Solicitud DELETE al endpoint `/tiposEventos` del backend
  const response = await axiosInstance.delete(`/tiposEventos/${idTipoEvento}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Funcion para busqueda de tiposEventos.
export const buscarTiposEventos = async (q) => {
  try {
    const response = await axiosInstance.get(`/tiposEventos/search?q=${encodeURIComponent(q)}`);
    return response.data;
  } catch (err) {
    console.error("Error al buscar tiposEventos:", err);
    throw err;
  }
};

// Funcion para filtrar los tiposEventos.
export const filtrarTiposEventos = async (filtro) => {
  try {
    const response = await axiosInstance.get(`/tiposEventos/filter?status=${encodeURIComponent(filtro)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar tiposEventos:", err);
    throw err;
  }
};
