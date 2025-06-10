// Instancia de axios con una configuración base
import axiosInstance from "./axiosInstance";

// Funcion para obtener todos los administradores desde el back end.
export async function getAllClients() {
    // Solicitud GET al endpoint `/clients/list` del backend
    const response = await axiosInstance.get("/clients/list");
    // Se retornan los datos devueltos por el backend
    return response.data;
}
