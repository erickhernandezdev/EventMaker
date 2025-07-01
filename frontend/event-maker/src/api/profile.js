// Instancia de axios con una configuración base
import axiosInstance from "./axiosInstance";

// Función que se utiliza para solicitarle al API la información del perfil del usuario
export async function getProfile() {
  const response = await axiosInstance.get("/profile");
  return response.data;
}

// Función que se utiliza para solicitarle al API desactivar la cuenta
export async function deactivateProfile(password) {
  const response = await axiosInstance.post("/profile/deactivate",
    { password }
  );
  return response.data;
}

// Función que se utiliza para solicitarle al API el cambio de la contraseña
export async function changePassword(currentPassword, newPassword) {
  const response = await axiosInstance.put("/profile/change_password",
    { currentPassword, newPassword }
  );
  return response.data;
}

// Función que se utiliza para solicitarle al API la actualización de los datos del usuario
// El `body` debe contener `firstName`, `middleName`, `lastName1` , `lastName2`, `documentId`, `birthDate`,
// `phone` y `address`
export async function updateUserInf(body) {
  const response = await axiosInstance.put("/profile/modify", body);
  return response.data;
}

// Función que se utiliza para solicitarle al API la información del las reservaciones hechas por el usuario
export async function getReservations() {
  const response = await axiosInstance.get("/profile/reservations");
  return response.data;
}