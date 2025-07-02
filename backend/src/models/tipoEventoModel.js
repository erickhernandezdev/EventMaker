import { getConnection, executeQuery } from "../config/databaseConfig.js";
import oracledb from "oracledb";

// Función que obtiene todas las personas de la base de datos
export async function getTiposEventosModel() {
  // Consulta SQL que queremos ejecutar
  const query = `
    SELECT s.*,
           p.CORREO_ELECTRONICO AS CORREO_ELECTRONICO_PERSONA
    FROM CENTRO_EVENTOS.TIPOS_EVENTOS s
    INNER JOIN CENTRO_EVENTOS.PERSONAS p ON s.ID_PERSONA = p.ID_PERSONA
  `;
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron tipos de eventos en la base de datos.");
    return [];
  }
}

// Función que agrega un nuevo servicio a la base de datos
export async function addTipoEventoModel(datosTipoEvento) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = `
    INSERT INTO CENTRO_EVENTOS.TIPOS_EVENTOS (NOMBRE, DESCRIPCION, ID_PERSONA)
    VALUES (:1, :2, :3)
  `;

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = [
    datosTipoEvento.NOMBRE,
    datosTipoEvento.DESCRIPCION,
    datosTipoEvento.ID_PERSONA,
  ];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, params);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Tipo de evento agregado correctamente" };
}

// Función que actualiza un servicio en la base de datos
export async function updateTipoEventoModel(idTipoEvento, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del servicio
  const query = `
    UPDATE CENTRO_EVENTOS.TIPOS_EVENTOS 
    SET NOMBRE = :1, DESCRIPCION = :2
    WHERE ID_TIPO_EVENTO = :3
  `;

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values = [
    nuevosDatos.nombre,
    nuevosDatos.descripcion,
    idTipoEvento,
  ];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Tipo de evento modificado correctamente" };
}

// Función que elimina un servicio de la base de datos
export async function deleteTipoEventoModel(idTipoEvento) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de eliminación usando el ID del servicio
  const query = "DELETE FROM CENTRO_EVENTOS.TIPOS_EVENTOS WHERE ID_TIPO_EVENTO = :1";
  // Aquí pasamos el ID del servicio que se recibe desde el frontend
  const values = [idTipoEvento];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Tipo de evento con ID ${idTipoEvento} eliminado correctamente.` };
}

// Función que busca servicios por nombre, apellido o correo
// Se comunica con una función PL/SQL en un paquete Oracle (PKG_SERVICIOS.BUSCAR_SERVICIOS)
export async function searchTipoEventoModel(q) {
  const connection = await getConnection(); // Obtiene la conexión a la base de datos

  // Parámetros que serán enviados al procedimiento PL/SQL
  const binds = {
    q,
    cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, // Cursor de salida. Contendrá los resultados
  };

  try {
    const result = await connection.execute(
      `BEGIN PKG_TIPOS_EVENTOS.BUSCAR_TIPOS_EVENTOS(:q, :cursor); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesa el cursor para obtener todas las filas
    const resultSet = result.outBinds.cursor;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve un array de objetos con los servicios encontrados
  } catch (err) {
    console.error("Error en PL/SQL:", err);
    throw new Error("Error al ejecutar bloque PL/SQL.");
  } finally {
    await connection.close();
  }
}

// Funcion que filtra segun el estado recibido como parametro. Utiliza un procedimiento PL/SQL.
export async function searchTipoEventoByFilterModel(filtro) {
  const connection = await getConnection();

  // Parámetros que se envían al procedimiento PL/SQL
  const binds = {
    filtro,
    result: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, // Cursor de salida con los resultados
  };

  try {
    // llamada al procedimiento del paquete Oracle
    const result = await connection.execute(
      `BEGIN PKG_TIPOS_EVENTOS.FILTRAR_TIPOS_EVENTOS(:filtro, :result); END;`,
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
    throw new Error("Error al filtrar servicios modelo.");
  } finally {
    await connection.close();
  }
}
