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

export async function deactivateProfile(token, password) {
  const response = await axiosInstance.post("/profile/deactivate",
    { password }, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }
  );
  return response.data;
}


