import { executeQuery } from '../config/databaseConfig.js';
import oracledb from "oracledb"

export async function getClientListFromDB() {
    /*const query = `
    SELECT CORREO_ELECTRONICO, PRIMER_NOMBRE, SEGUNDO_NOMBRE,
      PRIMER_APELLIDO, SEGUNDO_APELLIDO, DOCUMENTO_IDENTIDAD, 
      FECHA_NACIMIENTO, TELEFONO_CONTACTO, DIRECCION_RESIDENCIA,
      FECHA_REGISTRO, ESTADO, ID_ROL_USUARIO
    FROM CENTRO_EVENTOS.PERSONAS
    WHERE ID_ROL_USUARIO = 'C'
    `;*/
    const query = `
    SELECT CORREO_ELECTRONICO, PRIMER_NOMBRE, SEGUNDO_NOMBRE,
      PRIMER_APELLIDO, SEGUNDO_APELLIDO, DOCUMENTO_IDENTIDAD, 
      FECHA_REGISTRO, ESTADO
    FROM CENTRO_EVENTOS.PERSONAS
    WHERE ID_ROL_USUARIO = 'C'
    `;
    const result = await executeQuery(query, {}, { outFormat: oracledb.OBJECT });

    if (result.rows.length === 0) {
        return [];
    }

    return result.rows.map(row => ({
        email: row.CORREO_ELECTRONICO,
        firstName: row.PRIMER_NOMBRE,
        middleName: row.SEGUNDO_NOMBRE,
        lastName: row.PRIMER_APELLIDO,
        secondLastName: row.SEGUNDO_APELLIDO,
        identityDocument: row.DOCUMENTO_IDENTIDAD,
        registrationDate: row.FECHA_REGISTRO,
        userStatus: row.ESTADO
    }));
}
