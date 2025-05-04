import { executeQuery } from "../config/databaseConfig.js";

// Función utilizada para verificar si un correo ya se encuentra registrado en la base de datos.
export async function isEmailRepeated(email) {
    const query = `SELECT 1 FROM CENTRO_EVENTOS.PERSONAS WHERE CORREO_ELECTRONICO = :email`;
    const result = await executeQuery(query, email, {});
    if (result.rows.length > 0) {
        console.log("mayor a 0")
        return true
    }
    return false
}