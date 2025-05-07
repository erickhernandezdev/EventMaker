import { executeQueryGetAll } from '../config/databaseConfig.js';

export async function getPasswordHash(email) {
    const query = `
    SELECT ID_PERSONA, ID_ROL_USUARIO, HASH_CONTRASENA, ESTADO 
    FROM CENTRO_EVENTOS.PERSONAS
    WHERE CORREO_ELECTRONICO = :email`;
    const result = await executeQueryGetAll(query, email);

    // Usuario no encontrado
    if (result.rows.length === 0) {
        return null;
    }
    // Usuario encontrado, devolver el hash y la información asociada
    // Desestructuración de la respuesta:
    const [idUser, role, hash, state] = result.rows[0];
    // devolver un objeto
    return { idUser, role, hash, state };
}