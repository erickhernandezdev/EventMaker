import { executeQueryGetAll } from '../config/databaseConfig.js';

export async function getUserById(idUser) {
    const query = `
    SELECT CORREO_ELECTRONICO, PRIMER_NOMBRE, SEGUNDO_NOMBRE,
      PRIMER_APELLIDO, SEGUNDO_APELLIDO, DOCUMENTO_IDENTIDAD, 
      FECHA_NACIMIENTO, TELEFONO_CONTACTO, DIRECCION_RESIDENCIA,
      FECHA_REGISTRO, ESTADO, ID_ROL_USUARIO
    FROM CENTRO_EVENTOS.PERSONAS
    WHERE ID_PERSONA = :idUser
    `;
    const result = await executeQueryGetAll(query, idUser);
    if (result.rows.length === 0) {
        return null;
    }
    // extraer las variables de la consulta
    const [
        email, firstName, middleName, lastName, secondLastName,
        identityDocument, birthDate, phone, address, registrationDate,
        userStatus, role
    ] = result.rows[0];

    return {
        email, firstName, middleName, lastName, secondLastName,
        identityDocument, birthDate, phone, address, registrationDate,
        userStatus, role
    };
}
