import axiosInstance from "./axiosInstance";

// Por id
export async function getCentroById(id) {
  try {
    const response = await axiosInstance.get(`/centros/data/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener el centro con ID ${id}:`, error);
    return null;
  }
}