// Instancia de axios para comunicacion.
import axiosInstance from "./axiosInstance";

// Funcion para obtener todos los equipos desde el back end.
export async function getAllEquipos() {
  console.log("Solicitud equipos recibida:");
  // Solicitud GET al endpoint `/centros` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axiosInstance.get("/equipos");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que agrega un nuevo equipos en la base de datos
export async function insertEquipo(datosEquipo) {
  // Se recibe un objeto con los datos del nuevo centro
  console.log("Solicitud recibida:");
  // Solicitud POST al endpoint `/centros` del backend
  const response = await axiosInstance.post("/equipos", datosEquipo);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que actualiza los datos de un equipos en la base
// idEquipo funciona como id del equipo.
export async function updateEquipo(idEquipo, nuevosDatos) {
  console.log("Solicitud equipo recibida:");
  // Solicitud PUT al endpoint `/equipos` del backend
  const response = await axiosInstance.put(`/equipos/${idEquipo}`, nuevosDatos);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un equipo de la base
export async function deleteEquipo(idEquipo) {
  console.log("Solicitud recibida: Borrar equipo");
  console.log("ID del equipo a eliminar (estamos en api front):", idEquipo);
  // Solicitud DELETE al endpoint `/equipos` del backend
  const response = await axiosInstance.delete(`/equipos/${idEquipo}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Funcion para busqueda de equipos.
export const buscarEquipos = async (q) => {
  try {
    const response = await axiosInstance.get(`/equipos/search?q=${encodeURIComponent(q)}`);
    return response.data;
  } catch (err) {
    console.error("Error al buscar equipos:", err);
    throw err;
  }
};

// Funcion para filtrar los equipos.
export const filtrarEquipos = async (filtro) => {
  try {
    const response = await axiosInstance.get(`/equipos/filter?status=${encodeURIComponent(filtro)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar equipos:", err);
    throw err;
  }
};