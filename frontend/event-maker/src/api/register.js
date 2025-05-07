// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";
// Función que realiza el registro
export async function postRegister(email, password, firstName, middleName,
  lastName1, lastName2, documentId, birthDate, phone, address) {
  // Solicitud GET al endpoint `/centros` del backend
  const response = await axiosInstance.post("/register", {
    email: email,
    password: password,
    firstName: firstName,
    middleName: middleName,
    lastName1: lastName1,
    lastName2: lastName2,
    documentId: documentId,
    birthDate: birthDate,
    phone: phone,
    address: address,
    role: "C"
  });
  // Se retornan los datos devueltos por el backend
  return response.data;
}