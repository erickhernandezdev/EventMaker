import axiosInstance from "./axiosInstance";

// Por id
export async function getModeloById(id) {
  try {
    const response = await axiosInstance.get(`/modelo/data/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener el modelo con ID ${id}:`, error);
    return null;
  }
}