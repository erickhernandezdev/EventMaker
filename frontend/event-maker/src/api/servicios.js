// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todos los servicios desde el backend
export async function getAllServicios() {
  // Solicitud GET al endpoint `/servicios` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axiosInstance.get("/servicios");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que agrega un nuevo servicio en la base
export async function insertServicio(datosServicio) {
  // Se recibe un objeto con los datos del nuevo servicio
  // Solicitud POST al endpoint `/servicios` del backend
  const response = await axiosInstance.post("/servicios", datosServicio);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que actualiza los datos de un servicio en la base
export async function updateServicio(datosServicio, nuevosDatos) {
  // Solicitud PUT al endpoint `/servicios` del backend
  const response = await axiosInstance.put(
    `/servicios/${datosServicio}`,
    nuevosDatos
  );
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un servicio de la base
export async function deleteServicio(idServicio) {
  // Solicitud DELETE al endpoint `/servicios` del backend
  const response = await axiosInstance.delete(`/servicios/${idServicio}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Funcion para busqueda de servicios.
export const buscarServicios = async (q) => {
  try {
    const response = await axiosInstance.get(`/servicios/search?q=${encodeURIComponent(q)}`);
    return response.data;
  } catch (err) {
    console.error("Error al buscar servicios:", err);
    throw err;
  }
};

// Funcion para filtrar los servicios.
export const filtrarServicios = async (filtro) => {
  try {
    const response = await axiosInstance.get(`/servicios/filter?status=${encodeURIComponent(filtro)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar servicios:", err);
    throw err;
  }
};
