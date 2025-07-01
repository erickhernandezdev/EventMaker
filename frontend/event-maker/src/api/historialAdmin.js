// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todas las reservas desde el backend
export async function getAllReservasHistorial() {
  console.log("Solicitud recibida:");
  // Solicitud GET al endpoint `/centros` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axiosInstance.get("/reservaClientes");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un tipo de equipo físico de la base
export async function deleteReservaHistorial(idReservacion) {
  try {
    console.log("Solicitud recibida: Eliminar reservación con ID:", idReservacion);
    // Solicitud DELETE al endpoint `/reservaCliente` del backend
    const response = await axiosInstance.delete(`/reservaCliente/${idReservacion}`);
    // Se retornan los datos devueltos por el backend
    return response.data;
  } catch (err) {
    console.error("Error al eliminar reservación:", err);
    throw err;
  }
}
// Funcion para busqueda
export const buscarReservasHistorial = async (q) => {
  try {
    const response = await axiosInstance.get(`/reservaCliente/search?q=${encodeURIComponent(q)}`);
    return response.data;
  } catch (err) {
    console.error("Error al buscar reservaciones:", err);
    throw err;
  }
};

// Funcion para filtrar.
export const filtrarReservasHistorial = async (orden) => {
  try {
    const response = await axiosInstance.get(`/reservaCliente/filter?status=${encodeURIComponent(orden)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar reservaciones:", err);
    throw err;
  }
};