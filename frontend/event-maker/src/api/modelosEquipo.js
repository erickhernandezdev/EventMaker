// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todos los modelos de equipos físicos desde el backend
export async function getAllModelosEquipo() {
  const response = await axiosInstance.get("/modelosEquipo");
  return response.data;
}

// Función que agrega un nuevo tipo de modelo de equipo físico a la bd
export async function insertModeloEquipo(datosModeloEquipo) {
  const response = await axiosInstance.post("/modelosEquipo", datosModeloEquipo);
  return response.data;
}

// Función que actualiza los datos de un modelo de equipo físico en la base de datos
export async function updateModeloEquipo(idModeloEquipo, nuevosDatos) {
  const response = await axiosInstance.put(`/modelosEquipo/${idModeloEquipo}`, nuevosDatos);
  return response.data;
}

// Función que elimina un modelo de equipo físico de la base de datos
export async function deleteModeloEquipo(idModeloEquipo) {
  const response = await axiosInstance.delete(`/modelosEquipo/${idModeloEquipo}`);
  return response.data;
}

// Función para búsqueda
export const buscarModelos = async (q) => {
  try {
    const response = await axiosInstance.get(`/modelosEquipo/search?q=${encodeURIComponent(q)}`);
    return response.data;
  } catch (err) {
    console.error("Error al buscar modelo de equipo: ", err);
    throw err;
  }
}

// Función para filtrar los modelos de equipo
export const filtrarModelosEquipo = async (filtro) => {
  try {
    const response = await axiosInstance.get(`/modelosEquipo/filter?status=${encodeURIComponent(filtro)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar los modelos de equipo: ", err);
    throw err;
  }
};
