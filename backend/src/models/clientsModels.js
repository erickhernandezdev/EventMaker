import { executeQuery } from '../config/databaseConfig.js';

export async function getClientListFromDB() {
  const query = `
    SELECT ID_PERSONA, CORREO_ELECTRONICO, 
      PRIMER_NOMBRE, SEGUNDO_NOMBRE,
      PRIMER_APELLIDO, SEGUNDO_APELLIDO, DOCUMENTO_IDENTIDAD, 
      FECHA_REGISTRO, ESTADO,
      ID_ROL_USUARIO, FECHA_NACIMIENTO, 
      TELEFONO_CONTACTO,
      DIRECCION_RESIDENCIA
    FROM CENTRO_EVENTOS.PERSONAS
    WHERE ID_ROL_USUARIO = 'C' AND ESTADO = 'A'
    ORDER BY PRIMER_NOMBRE, COALESCE(SEGUNDO_NOMBRE, ''), 
         PRIMER_APELLIDO, COALESCE(SEGUNDO_APELLIDO, '')
    `;
  const result = await executeQuery(query);

  if (result && result.length > 0) {
    return result;
  } else {
    return [];
  }
}
