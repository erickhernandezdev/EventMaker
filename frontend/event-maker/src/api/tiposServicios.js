// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todas los tipos de servicio desde el backend
export async function getAllTiposServicios() {
    console.log("Solicitud recibida:");
    // Solicitud GET al endpoint `/tiposServicios` del backend
    // Nota: Un endpoint es una URL que expone una funcionalidad de la API
    console.log("Request made to:", axiosInstance.defaults.baseURL + "/tiposServicios");
    const response = await axiosInstance.get("/tiposServicios");
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que agrega un nuevo tipo de servicio en la base
export async function insertTiposServicios(datosTiposServicios) {
    // Se recibe un objeto con los datos de la nueva sala
    console.log("Solicitud recibida:");
    // Solicitud POST al endpoint `/tiposServicios` del backend
    const response = await axiosInstance.post("/tiposServicios", datosTiposServicios);
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que actualiza los datos de un tipo de servicio en la base
export async function updateTiposServicios(idTipoServicio, nuevosDatos) {
    console.log("Solicitud recibida:");
    // Solicitud PUT al endpoint `/tiposServicios` del backend
    const response = await axiosInstance.put(`/tiposServicios/${idTipoServicio}`, nuevosDatos);
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que elimina un tipo de servicio de la base
export async function deleteTiposServicios(idTipoServicio) {
    console.log("Solicitud recibida: Borrar tipo servicio");
    console.log("ID del tipo de servicio a eliminar (estamos en api front):", idTipoServicio);
    // Solicitud DELETE al endpoint `/tiposServicios` del backend
    const response = await axiosInstance.delete(`/tiposServicios/${idTipoServicio}`);
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Funcion para busqueda de tipos de servicio.
export const buscarTiposServicios = async (q) => {
    try {
        const response = await axiosInstance.get(`/tiposServicios/search?q=${encodeURIComponent(q)}`);
        return response.data;
    } catch (err) {
        console.error("Error al buscar tipos de servicio:", err);
        throw err;
    }
};

// Funcion para filtrar los tipos de servicio.
export const filtrarTiposServicios = async (filtro) => {
    try {
        const response = await axiosInstance.get(`/tiposServicios/filter?status=${encodeURIComponent(filtro)}`);
        return response.data;
    } catch (err) {
        console.error("Error al filtrar tipos de servicio:", err);
        throw err;
    }
};