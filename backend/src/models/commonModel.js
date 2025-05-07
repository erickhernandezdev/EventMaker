import { executeQueryGetAll } from "../config/databaseConfig.js";

// Función utilizada para verificar si un correo ya se encuentra registrado en la base de datos.
export async function isEmailRepeated(email) {
    const query = `SELECT 1 FROM CENTRO_EVENTOS.PERSONAS WHERE CORREO_ELECTRONICO = :email`;
    const result = await executeQueryGetAll(query, email, {});
    if (result.rows.length > 0) {
        return true
    }
    return false
}