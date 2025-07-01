import { executeQueryGetAll } from '../config/databaseConfig.js';

export async function getUserById(idUser, roleUser = null) {
  let query = `
    SELECT CORREO_ELECTRONICO, PRIMER_NOMBRE, SEGUNDO_NOMBRE,
      PRIMER_APELLIDO, SEGUNDO_APELLIDO, DOCUMENTO_IDENTIDAD, 
      FECHA_NACIMIENTO, TELEFONO_CONTACTO, DIRECCION_RESIDENCIA,
      FECHA_REGISTRO, ESTADO, ID_ROL_USUARIO
    FROM CENTRO_EVENTOS.PERSONAS
    WHERE ID_PERSONA = :idUser
    `;
  let result;
  if (roleUser) {
    query += ` AND ID_ROL_USUARIO = :roleUser`;
    result = await executeQueryGetAll(query, { idUser, roleUser });

  } else {
    result = await executeQueryGetAll(query, idUser);
  }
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

// Función que se utiliza para desactivar un usuario
export async function deactivateUser(idUser) {
  const query = `
    UPDATE CENTRO_EVENTOS.PERSONAS
    SET ESTADO = 'I'
    WHERE ID_PERSONA = :idUser
    `;
  const result = await executeQueryGetAll(query, idUser, { autoCommit: true });
  return result.rowsAffected > 0;
}

// Función utilizada para actualizar un usuario
export async function updateUser(values) {
  const query = `
      UPDATE CENTRO_EVENTOS.PERSONAS SET
        PRIMER_NOMBRE = :firstName,
        SEGUNDO_NOMBRE = :middleName,
        PRIMER_APELLIDO = :lastName1,
        SEGUNDO_APELLIDO = :lastName2,
        DOCUMENTO_IDENTIDAD = :documentId,
        FECHA_NACIMIENTO = TO_DATE(:birthDate, 'DD-MM-YYYY'),
        TELEFONO_CONTACTO = :phone,
        DIRECCION_RESIDENCIA = :address
      WHERE ID_PERSONA = :idUser
    `;

  const result = await executeQueryGetAll(query, values, { autoCommit: true });
  return result.rowsAffected > 0;
}


// Función utilizada para actualizar la contraseña de un usuario
export async function updateUserPassword(values) {
  const query = `
      UPDATE CENTRO_EVENTOS.PERSONAS SET
        HASH_CONTRASENA = :hash
      WHERE ID_PERSONA = :idUser
    `;
  const result = await executeQueryGetAll(query, values, { autoCommit: true });
  return result.rowsAffected > 0;
}

// Función utilizada para obtener las reservaciones hechas por el usuario
export async function getReservationsById(idUser) {
  let query = `
        SELECT ID_RESERVACION,
        FECHA_INICIO,
        FECHA_FINAL
        FROM CENTRO_EVENTOS.RESERVACIONES
        WHERE RESERVACIONES.ID_PERSONA = :idUser
    `;
  let result;

  result = await executeQueryGetAll(query, idUser);

  if (result.rows.length === 0) {
    return null;
  }
  // extraer las variables de la consulta
  const [
    reservation_id, fecha_inicio, fecha_fin
  ] = result.rows[0];

  return {
    reservation_id, fecha_inicio, fecha_fin
  };
}
