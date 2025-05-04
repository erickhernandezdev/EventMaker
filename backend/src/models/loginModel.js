import { executeQuery } from '../config/databaseConfig.js';

export async function getPasswordHash(email) {
    const query = `
    SELECT HASH_CONTRASENA 
    FROM CENTRO_EVENTOS.PERSONAS 
    WHERE CORREO_ELECTRONICO = :email`;
    const result = await executeQuery(query, email);
    // Usuario no encontrado
    if (result.rows.length === 0) {
        return null;
    }
    // Usuario encontrado, devolver el hash
    return result.rows[0][0]; // Retorna el hash
}
