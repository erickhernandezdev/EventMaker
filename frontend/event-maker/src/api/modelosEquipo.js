// Instancia de axios con una configuracion base
import axiosInstance from "./axiosInstance";

// Función que obtiene todos los modelos de equipos físicos desde el backend
export async function getAllModelosEquipo() {
    console.log("Llego getAllModelosEquipo")
    const response = await axiosInstance.get("/modelosEquipo");
    return response.data;
}

// Función que agrega un nuevo tipo de modelo de equipo físico a la bd
export async function insertEquiposTipo(datosModeloEquipo) {
    const response = await axiosInstance.post("/modelosEquipo", datosModeloEquipo);
    return response.data;
}

// Función que actualiza los datos de un modelo de equipo físico en la base de datos
export async function updateEquiposTipo(idModeloEquipo, nuevosDatos) {
    const response = await axiosInstance.put(`/modelosEquipo/${idModeloEquipo}`, nuevosDatos);
    return response.data;
}

// Función que elimina un modelo de equipo físico de la base de datos
export async function deleteEquiposTipo(idModeloEquipo) {
    const response = await axiosInstance.delete(`/modelosEquipo/${idModeloEquipo}`);
    return response.data;
}