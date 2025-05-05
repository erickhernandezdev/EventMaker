// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";
// Función que realiza el login
export async function postLogin(email, password) {
    // Solicitud GET al endpoint `/centros` del backend
    const response = await axiosInstance.post("/login", {
        email: email,
        password: password
    });
    // Se retornan los datos devueltos por el backend
    return response.data;
}