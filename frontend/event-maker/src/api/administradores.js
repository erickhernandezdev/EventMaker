// Instancia de axios para comunicacion.
import axiosInstance from "./axiosInstance";

// Funcion para obtener todos los administradores desde el back end.
export async function getAllAdmins() {
    console.log("Solicitud admins recibida:");
    // Solicitud GET al endpoint `/centros` del backend
    // Nota: Un endpoint es una URL que expone una funcionalidad de la API
    const response = await axiosInstance.get("/administradores");
    // Se retornan los datos devueltos por el backend
    return response.data;
}

// Función que agrega un nuevo administrador en la base de datos
export async function insertAdmin(datosAdmin) {
    // Se recibe un objeto con los datos del nuevo centro
    console.log("Solicitud recibida:");
    // Solicitud POST al endpoint `/centros` del backend
    const response = await axiosInstance.post("/administradores", datosAdmin);
    // Se retornan los datos devueltos por el backend
    return response.data;
}
  
// Función que actualiza los datos de un admin en la base
// idAdmin funciona como id del administrador.
export async function updateAdmin(idAdmin, nuevosDatos) {
console.log("Solicitud admin recibida:");
// Solicitud PUT al endpoint `/administradores` del backend
const response = await axiosInstance.put(`/administradores/${idAdmin}`, nuevosDatos);
// Se retornan los datos devueltos por el backend
return response.data;
}

// Función que elimina un centro de la base
export async function deleteAdmin(idAdmin) {
console.log("Solicitud recibida: Borrar admin");
console.log("ID del administrador a eliminar (estamos en api front):", idAdmin);
// Solicitud DELETE al endpoint `/administradores` del backend
const response = await axiosInstance.delete(`/administradores/${idAdmin}`);
// Se retornan los datos devueltos por el backend
return response.data;
}
  
// Funcion para busqueda de admins.
export const buscarAdministradores = async (q) => {
    try{
        const response = await axiosInstance.get(`/administradores/search?q=${encodeURIComponent(q)}`);
        return response.data;
    } catch (err) {
        console.error("Error al buscar administradores:", err);
        throw err;
    }
};

// Funcion para filtrar los admins.
export const filtrarAdministradores = async (filtro) => {
  try {
    const response = await axiosInstance.get(`/administradores/filter?status=${encodeURIComponent(filtro)}`);
    return response.data;
  } catch (err) {
    console.error("Error al filtrar administradores:", err);
    throw err;
  }
};

