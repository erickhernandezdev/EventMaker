import { executeQueryGetAll } from '../config/databaseConfig.js';
import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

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
  const query = `
    SELECT *
    FROM CENTRO_EVENTOS.RESERVACIONES
    WHERE ID_PERSONA = :idUser
  `;

  const result = await executeQueryGetAll(query, { idUser });

  if (!result.rows || result.rows.length === 0) {
    return [];
  }

  return result.rows.map(([ID_RESERVACION, FECHA_INICIO, FECHA_FINAL]) => ({
    ID_RESERVACION,
    FECHA_INICIO,
    FECHA_FINAL
  }));
}

// Función que obtiene toda la información necesaria para mostrar el historial de reservas
export async function getReservationHistoryById(idUser) {
  const connection = await getConnection();

  const binds = {
    p_id_persona: idUser,
    p_reservas: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    p_servicios: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    p_salas: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
  };

  try {
    const result = await connection.execute(
      `BEGIN 
        CENTRO_EVENTOS.PKG_RESERVA_PERFIL.OBTENER_RESERVAS_USUARIO(
          :p_id_persona,
          :p_reservas,
          :p_servicios,
          :p_salas
        ); 
      END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const reservas = await result.outBinds.p_reservas.getRows();
    const servicios = await result.outBinds.p_servicios.getRows();
    const salas = await result.outBinds.p_salas.getRows();

    // Aquí logueamos los resultados para verlos en consola
    console.log("Reservas obtenidas:", reservas);
    console.log("Salas obtenidas:", salas);

    await result.outBinds.p_reservas.close();
    await result.outBinds.p_servicios.close();
    await result.outBinds.p_salas.close();

    return {
      reservas: Array.isArray(reservas) ? reservas : [],
      servicios: Array.isArray(servicios) ? servicios : [],
      salas: Array.isArray(salas) ? salas : []
    };
  } catch (error) {
    console.error("Error al obtener el histórico de reservaciones:", error);
    throw new Error("No se pudo obtener el histórico de reservaciones.");
  } finally {
    await connection.close();
  }
}

