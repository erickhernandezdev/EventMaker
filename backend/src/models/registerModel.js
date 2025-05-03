import { getConnection, executeQuery } from "../config/databaseConfig.js";

export async function getUserByIdFromDB(userId) {
    const connection = await getConnection();
    const result = await executeQuery("SELECT * FROM users WHERE id = :id", [userId]);
    await connection.close();
    return result.rows[0];
}


export async function insertPerson(values) {
    const query = `
    INSERT INTO CENTRO_EVENTOS.PERSONAS (
      NOMBRE_USUARIO, CORREO_ELECTRONICO, HASH_CONTRASENA,
      PRIMER_NOMBRE, SEGUNDO_NOMBRE, PRIMER_APELLIDO, SEGUNDO_APELLIDO,
      DOCUMENTO_IDENTIDAD, FECHA_NACIMIENTO, TELEFONO_CONTACTO,
      DIRECCION_RESIDENCIA, FECHA_REGISTRO, ESTADO, ID_ROL_USUARIO
    ) VALUES (
      :name, :email, :hash, :firstName, :middleName, :lastName1, :lastName2,
      :documentId, TO_DATE(:birthDate, 'DD-MM-YYYY'), :phone,
      :address, SYSDATE, 'A', :role
    )`;
    return await executeQuery(query, values, { autoCommit: true })
}

