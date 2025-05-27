// Instancia de axios con una configuración base
import axiosInstance from "./axiosInstance";
import { addAuth } from "./utils";

// Función que se utiliza para solicitarle al API la información del perfil del usuario
export async function getProfile(token) {
  const response = await axiosInstance.get("/profile", addAuth(token));
  return response.data;
}

// Función que se utiliza para solicitarle al API desactivar la cuenta
export async function deactivateProfile(token, password) {
  const response = await axiosInstance.post("/profile/deactivate",
    { password },
    addAuth(token)
  );
  return response.data;
}

// Función que se utiliza para solicitarle al API el cambio de la contraseña
export async function changePassword(token, currentPassword, newPassword) {
  const response = await axiosInstance.post("/profile/change_password",
    { currentPassword, newPassword },
    addAuth(token)
  );
  return response.data;
}