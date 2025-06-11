import { getConnection, executeQuery } from "../config/databaseConfig.js";
import oracledb from "oracledb";

// Función que obtiene todas las personas de la base de datos
export async function getCentrosModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM CENTROS_EVENTOS";
  console.log("LLEGO LA SOLICITUD");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron centros en la base de datos.");
    return [];
  }
}

// Función que agrega un nuevo centro a la base de datos
export async function addCentroModel(datosCentro) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = `
    INSERT INTO CENTROS_EVENTOS (NOMBRE, DESCRIPCION, ID_DISTRITO, ID_PERSONA)
    VALUES (:1, :2, :3, :4)
  `;

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = [
    datosCentro.NOMBRE,
    datosCentro.DESCRIPCION,
    datosCentro.ID_DISTRITO,
    datosCentro.ID_PERSONA,
  ];

  console.log("LLEGO LA SOLICITUD");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, params);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Centro agregado correctamente" };
}

// Función que actualiza un centro en la base de datos
export async function updateCentroModel(idCentro, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del centro
  const query = `
    UPDATE CENTROS_EVENTOS 
    SET NOMBRE = :1, DESCRIPCION = :2 
    WHERE ID_CENTRO_EVENTOS = :3
  `;

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values = [nuevosDatos.nombre, nuevosDatos.descripcion, idCentro];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Centro modificado correctamente" };
}

// Función que elimina un centro de la base de datos
export async function deleteCentroModel(idCentro) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  console.log("Valor de ID centro:", idCentro);

  // Consulta SQL de eliminación usando el ID del centro
  const query = "DELETE FROM CENTROS_EVENTOS WHERE ID_CENTRO_EVENTOS = :1";
  // Aquí pasamos el ID del centro que se recibe desde el frontend
  const values = [idCentro];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Centro con ID ${idCentro} eliminado correctamente.` };
}

// Función que busca centros por nombre, apellido o correo
// Se comunica con una función PL/SQL en un paquete Oracle (PKG_CENTROS.BUSCAR_CENTROS)
export async function searchCentroModel(q) {
  const connection = await getConnection(); // Obtiene la conexión a la base de datos

  // Parámetros que serán enviados al procedimiento PL/SQL
  const binds = {
    q,
    cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, // Cursor de salida. Contendrá los resultados
  };

  try {
    const result = await connection.execute(
      `BEGIN PKG_CENTROS.BUSCAR_CENTROS(:q, :cursor); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesa el cursor para obtener todas las filas
    const resultSet = result.outBinds.cursor;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve un array de objetos con los centros encontrados
  } catch (err) {
    console.error("Error en PL/SQL:", err);
    throw new Error("Error al ejecutar bloque PL/SQL.");
  } finally {
    await connection.close();
  }
}

// Funcion que filtra segun el estado recibido como parametro. Utiliza un procedimiento PL/SQL.
export async function searchCentroByFilterModel(filtro) {
  const connection = await getConnection();

  // Parámetros que se envían al procedimiento PL/SQL
  const binds = {
    filtro,
    result: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, // Cursor de salida con los resultados
  };

  try {
    // llamada al procedimiento del paquete Oracle
    const result = await connection.execute(
      `BEGIN PKG_CENTROS.FILTRAR_CENTROS(:filtro, :result); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesamos los resultados del cursor
    const resultSet = result.outBinds.result;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve la lista de servicios filtrados
  } catch (error) {
    console.error("Error al ejecutar PL/SQL para filtro:", error);
    throw new Error("Error al filtrar centros modelo.");
  } finally {
    await connection.close();
  }
}
