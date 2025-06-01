// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";
// Función que realiza el registro
// El `body` debe contener `firstName`, `middleName`, `lastName1` , `lastName2`, `documentId`, `birthDate`,
// `phone`, `address` y `password`.
export async function postRegister(body) {
  // Solicitud GET al endpoint `/centros` del backend
  body.role = "C";
  const response = await axiosInstance.post("/register", body);
  // Se retornan los datos devueltos por el backend
  return response.data;
}