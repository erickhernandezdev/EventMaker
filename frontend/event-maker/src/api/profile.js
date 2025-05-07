// Instancia de axios con una configuración base
import axiosInstance from "./axiosInstance";

export async function getProfile(token) {
  const response = await axiosInstance.get("/profile", {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  return response.data;
}
