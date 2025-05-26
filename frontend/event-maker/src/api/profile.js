// Instancia de axios con una configuración base
import axiosInstance from "./axiosInstance";
import { addAuth } from "./utils";

export async function getProfile(token) {
  const response = await axiosInstance.get("/profile", addAuth(token));
  return response.data;
}

export async function deactivateProfile(token, password) {
  const response = await axiosInstance.post("/profile/deactivate",
    { password },
    addAuth(token)
  );
  return response.data;
}