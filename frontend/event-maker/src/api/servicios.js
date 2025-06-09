// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todos los servicios desde el backend
export async function getAllServicios() {
  console.log("Solicitud recibida:");
  // Solicitud GET al endpoint `/centros` del backend
  // Nota: Un endpoint es una URL que expone una funcionalidad de la API
  const response = await axiosInstance.get("/servicios");
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que agrega un nuevo servicio en la base
export async function insertServicio(datosServicio) {
  // Se recibe un objeto con los datos del nuevo centro
  console.log("Solicitud recibida:");
  // Solicitud POST al endpoint `/centros` del backend
  const response = await axiosInstance.post("/servicios", datosServicio);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que actualiza los datos de un servicio en la base
export async function updateServicio(datosServicio, nuevosDatos) {
  console.log("Solicitud recibida:");
  // Solicitud PUT al endpoint `/centros` del backend
  const response = await axiosInstance.put(`/servicios/${datosServicio}`, nuevosDatos);
  console.log("Datos del servicio a actualizar:", nuevosDatos);
  console.log("ID del servicio a actualizar:", datosServicio);
  console.log("Respuesta del backend:", response.data);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que elimina un servicio de la base
export async function deleteServicio(idServicio) {
  console.log("Solicitud recibida: Borrar servicio");
  console.log("ID del servicio a eliminar (estamos en api front):", idServicio);
  // Solicitud DELETE al endpoint `/centros` del backend
  const response = await axiosInstance.delete(`/servicios/${idServicio}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}
