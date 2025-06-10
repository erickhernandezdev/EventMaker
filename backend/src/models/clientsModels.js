import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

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

// Función que busca administradores por nombre, apellido o correo
// Se comunica con una función PL/SQL en un paquete Oracle (PKG_ADMINISTRADORES.BUSCAR_ADMINISTRADORES)
export async function searchClientsModel(q) {
  const connection = await getConnection(); // Obtiene la conexión a la base de datos

  // Parámetros que serán enviados al procedimiento PL/SQL
  const binds = {
    q,
    cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT } // Cursor de salida. Contendrá los resultados
  };

  try {
    const result = await connection.execute(
      `BEGIN PKG_CLIENTES.BUSCAR_CLIENTES(:q, :cursor); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesa el cursor para obtener todas las filas
    const resultSet = result.outBinds.cursor;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve un array de objetos con los administradores encontrados
  } catch (err) {
    console.error("Error en PL/SQL:", err);
    throw new Error("Error al ejecutar bloque PL/SQL.");
  } finally {
    await connection.close();
  }
}


// Funcion que filtra segun el estado recibido como parametro. Utiliza un procedimiento PL/SQL.
export async function searchClientByFilterModel(filtro) {

  const connection = await getConnection();

  // Parámetros que se envían al procedimiento PL/SQL
  const binds = {
    filtro,
    result: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT } // Cursor de salida con los resultados
  };

  try {
    // llamada al procedimiento del paquete Oracle
    const result = await connection.execute(
      `BEGIN PKG_CLIENTES.FILTRAR_CLIENTES(:filtro, :result); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesamos los resultados del cursor
    const resultSet = result.outBinds.result;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve la lista de administradores
  } catch (error) {
    console.error("Error al ejecutar PL/SQL para filtro:", error);
    throw new Error("Error al filtrar los clientes.");
  } finally {
    await connection.close();
  }
}