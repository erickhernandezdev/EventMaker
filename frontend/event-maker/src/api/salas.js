// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todas las salas desde el backend
export async function getAllSalas() {
    console.log("Solicitud recibida:");
    // Solicitud GET al endpoint `/salas` del backend
    // Nota: Un endpoint es una URL que expone una funcionalidad de la API
    console.log("Request made to:", axiosInstance.defaults.baseURL + "/salas");
    const response = await axiosInstance.get("/salas");
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que agrega una nueva sala en la base
export async function insertSala(datosSala) {
    // Se recibe un objeto con los datos de la nueva sala
    console.log("Solicitud recibida:");
    // Solicitud POST al endpoint `/salas` del backend
    const response = await axiosInstance.post("/salas", datosSala);
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que actualiza los datos de una sala en la base
export async function updateSala(idSala, nuevosDatos) {
    console.log("Solicitud recibida:");
    // Solicitud PUT al endpoint `/salas` del backend
    const response = await axiosInstance.put(`/salas/${idSala}`, nuevosDatos);
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que elimina una sala de la base
export async function deleteSala(idSala) {
    console.log("Solicitud recibida: Borrar sala");
    console.log("ID de la sala a eliminar (estamos en api front):", idSala);
    // Solicitud DELETE al endpoint `/salas` del backend
    const response = await axiosInstance.delete(`/salas/${idSala}`);
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Funcion para busqueda de salas.
export const buscarSalas = async (q) => {
    try {
        const response = await axiosInstance.get(`/salas/search?q=${encodeURIComponent(q)}`);
        return response.data;
    } catch (err) {
        console.error("Error al buscar salas:", err);
        throw err;
    }
};

// Funcion para filtrar las salas.
export const filtrarSalas = async (filtro) => {
    try {
        const response = await axiosInstance.get(`/salas/filter?status=${encodeURIComponent(filtro)}`);
        return response.data;
    } catch (err) {
        console.error("Error al filtrar salas:", err);
        throw err;
    }
};