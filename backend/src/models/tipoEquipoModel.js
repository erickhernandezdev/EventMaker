import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

export async function getTipoModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM TIPOS_EQUIPOS";
  console.log("LLEGO LA SOLICITUD tipo equipo model");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron Tipos de equipos en la base de datos.");
    return [];
  }
}

// Función que agrega un nuevo Tipo a la base de datos
export async function addTipoModel(datosTipoEquipo) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  const insertQuery = `
  INSERT INTO TIPOS_EQUIPOS (NOMBRE, DESCRIPCION, ID_PERSONA)
  VALUES (:1, :2, :3)
`;

  const params = [
    datosTipoEquipo.NOMBRE,
    datosTipoEquipo.DESCRIPCION,
    datosTipoEquipo.ID_PERSONA,
  ];

  console.log("Datos recibidos para insertar tipo de equipo:", datosTipoEquipo);

  console.log("Ejecutando query ADD tIPO mODEL...");

  console.log("LLEGO LA SOLICITUD query en TIPO EQUIPO MODEL");

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(insertQuery, params);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Tipo de equipo agregado correctamente" };
}

// Función que actualiza un tipo de equipo en la base de datos
export async function updateTipoModel(idTipoEquipo, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del tipo de servicio
  const query = `
    UPDATE TIPOS_EQUIPOS
    SET NOMBRE = :1, 
    DESCRIPCION = :2,
    ID_PERSONA = :3
    WHERE ID_TIPO_EQUIPO = :4
  `;

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values = [nuevosDatos.NOMBRE, nuevosDatos.DESCRIPCION, nuevosDatos.ID_PERSONA, idTipoEquipo];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Tipo de Equipo modificado correctamente." };
}

// Función que elimina un Tipo de equipo de la base de datos
export async function deleteTipoModel(idTipoEquipo) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  console.log("Valor de ID Tipo del equipo:", idTipoEquipo);

  // Consulta SQL de eliminación usando el ID
  const query = "DELETE FROM TIPOS_EQUIPOS WHERE ID_TIPO_EQUIPO = :1";
  // Aquí pasamos el ID que se recibe desde el frontend
  const values = [idTipoEquipo];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Tipo de equipo con ID ${idTipoEquipo} eliminado correctamente.` };
}

// Función que busca tipo de equipo por nombre
// Se comunica con una función PL/SQL en un paquete Oracle
export async function searchTiposModel(q) {
  const connection = await getConnection(); // Obtiene la conexión a la base de datos

  // Parámetros que serán enviados al procedimiento PL/SQL
  const binds = {
    q,
    cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, // Cursor de salida. Contendrá los resultados
  };

  try {
    const result = await connection.execute(
      `BEGIN PKG_TIPOS_EQUIPOS.BUSCAR_TIPOS_EQUIPOS(:q, :cursor); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesa el cursor para obtener todas las filas
    const resultSet = result.outBinds.cursor;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve un array de objetos con los tipos de equipo encontrados
  } catch (err) {
    console.error("Error en PL/SQL en tipo equipo model", err);
    throw new Error("Error al ejecutar bloque PL/SQL.");
  } finally {
    await connection.close();
  }
}

// Funcion que filtra segun el estado recibido como parametro. Utiliza un procedimiento PL/SQL.
export async function searchTipoByFilterModel(filtro) {
  const connection = await getConnection();

  // Parámetros que se envían al procedimiento PL/SQL
  const binds = {
    filtro,
    result: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, // Cursor de salida con los resultados
  };

  try {
    // llamada al procedimiento del paquete Oracle
    const result = await connection.execute(
      `BEGIN PKG_TIPOS_EQUIPOS.FILTRAR_TIPOS_EQUIPOS(:filtro, :result); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesamos los resultados del cursor
    const resultSet = result.outBinds.result;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve la lista de servicios filtrados
  } catch (error) {
    console.error("Error al ejecutar PL/SQL para filtro de tipo de equipo:", error);
    throw new Error("Error al filtrar tipo de equipo modelo.");
  } finally {
    await connection.close();
  }
}
