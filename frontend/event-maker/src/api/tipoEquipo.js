// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todos los tipos de equipos físicos desde el backend
export async function getAllEquiposTipo() {
  console.log("Solicitud recibida:");
  // Solicitud GET al endpoint `/tipoEquipo` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  console.log("Request made to:", axiosInstance.defaults.baseURL + "/tipoEquipo");
  const response = await axiosInstance.get("/tipoEquipo");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que agrega un nuevo tipo de equipo físico en la base
export async function insertEquiposTipo(datosEquiposTipo) {
  // Se recibe un objeto con los datos del nuevo equipo
  console.log("Solicitud recibida:");
  // Solicitud POST al endpoint `/tipoEquipo` del backend
  const response = await axiosInstance.post("/tipoEquipo", datosEquiposTipo);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que actualiza los datos de un tipo de equipo físico en la base
export async function updateEquiposTipo(idTipoEquipo, nuevosDatos) {
  console.log("Solicitud recibida:");
  // Solicitud PUT al endpoint `/tipoEquipo` del backend
  const response = await axiosInstance.put(`/tipoEquipo/${idTipoEquipo}`, nuevosDatos);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un tipo de equipo físico de la base
export async function deleteEquiposTipo(idTipoEquipo) {
  console.log("Solicitud recibida: Borrar tipo de equipo");
  console.log("ID del equipo físico a eliminar (estamos en api front):", idTipoEquipo);
  // Solicitud DELETE al endpoint `/tipoEquipo` del backend
  const response = await axiosInstance.delete(`/tipoEquipo/${idTipoEquipo}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}
// Funcion para busqueda de centros.
export const buscarEquiposTipo = async (q) => {
  try {
    const response = await axiosInstance.get(`/search?q=${encodeURIComponent(q)}`);
    return response.data;
  } catch (err) {
    console.error("Error al buscar tipo de equipo:", err);
    throw err;
  }
};

// Funcion para filtrar los centros.
export const filtrarEquiposTipo = async (filtro) => {
  try {
    const response = await axiosInstance.get(`/filter?status=${encodeURIComponent(filtro)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar tipo de equipo:", err);
    throw err;
  }
};
