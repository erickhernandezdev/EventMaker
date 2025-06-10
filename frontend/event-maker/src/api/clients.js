// Instancia de axios con una configuración base
import axiosInstance from "./axiosInstance";

// Funcion para obtener todos los administradores desde el backend.
export async function getAllClients() {
    // Solicitud GET al endpoint `/clients/list` del backend
    const response = await axiosInstance.get("/clients/list");
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que eliminar un cliente de la base de datos
// NOTA: por el momento, el parámetro se llama idAdmin porque está usando la misma función que se escribió para
// eliminar administradores. 
export async function deleteClient(idAdmin) {
    // Solicitud DELETE al endpoint `/clientes` del backend
    const response = await axiosInstance.delete(`/clients/${idAdmin}`);
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que actualiza los datos de un cliente en la base de datos
// NOTA: por el momento, el parámetro se llama idAdmin porque está usando la misma función que se escribió para
// actualizar administradores. 
export async function updateClient(idAdmin, newData) {
    // Solicitud PUT al endpoint `/clients` del backend
    const response = await axiosInstance.put(`/clients/${idAdmin}`, newData);
    return response.data;
}


// Funcion para la buscar clientes
export const buscarClientes = async (q) => {
    try {
        console.log("DENTRO DE BUSCAR CLIENTES");
        const response = await axiosInstance.get(`/clients/search?q=${encodeURIComponent(q)}`);
        return response.data;
    } catch (err) {
        console.error("Error al buscar clientes:", err);
        throw err;
    }
};

// Función para filtrar los clientes.
export const filtrarClientes = async (filtro) => {
    try {
        const response = await axiosInstance.get(`/clients/filter?status=${encodeURIComponent(filtro)}`);
        return response.data;
    } catch (err) {
        console.error("Error al filtrar clientes:", err);
        throw err;
    }
};
