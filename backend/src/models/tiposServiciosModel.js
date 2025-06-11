import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las salas de la base de datos
export async function getTiposServiciosModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM TIPOS_SERVICIOS";
  console.log("SOLICITUD REALIZADA");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron tipos de servicios en la base de datos.");
    return [];
  }
}

// Función que agrega un nuevo tipo de servicio a la base de datos
export async function addTiposServiciosModel(datosTiposServicios) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = `
    INSERT INTO TIPOS_SERVICIOS (NOMBRE, DESCRIPCION, ID_PERSONA)
    VALUES (:1, :2, :3)
  `;

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = [
    datosTiposServicios.NOMBRE,
    datosTiposServicios.DESCRIPCION,
    datosTiposServicios.ID_PERSONA
  ];

  console.log("LLEGÓ LA SOLICITUD");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, params);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Tipo de Servicio agregado correctamente" };
}

// Función que actualiza una sala en la base de datos
export async function updateTiposServiciosModel(idTipoServicio, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del tipo de servicio
  const query = `
    UPDATE TIPOS_SERVICIOS
    SET NOMBRE = :1, 
    DESCRIPCION = :2,  
    ID_PERSONA = :3
    WHERE ID_TIPO_SERVICIO = :4
  `;

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values = [nuevosDatos.NOMBRE, nuevosDatos.DESCRIPCION, nuevosDatos.ID_PERSONA, idTipoServicio];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Tipo de Servicio modificado correctamente." };
}

// Función que elimina una sala de la base de datos
export async function deleteTiposServiciosModel(idTipoServicio) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  console.log("Valor de ID Tipo Servicio:", idTipoServicio);

  // Consulta SQL de eliminación usando el ID del Tipo de Servicio
  const query = "DELETE FROM TIPOS_SERVICIOS WHERE ID_TIPO_SERVICIO = :1";
  // Aquí pasamos el ID del Tipo de Servicio que se recibe desde el frontend
  const values = [idTipoServicio];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Tipo de Servicio con ID ${idTipoServicio} eliminado correctamente.` };
}

// Función que busca tipos de servicio por nombre
// Se comunica con una función PL/SQL en un paquete Oracle (PKG_TIPOS_SERVICIOS.BUSCAR_TIPOS_SERVICIOS)
export async function searchTiposServiciosModel(q) {
  const connection = await getConnection(); // Obtiene la conexión a la base de datos

  // Parámetros que serán enviados al procedimiento PL/SQL
  const binds = {
    q,
    cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT } // Cursor de salida. Contendrá los resultados
  };

  try {
    const result = await connection.execute(
      `BEGIN PKG_TIPOS_SERVICIOS.BUSCAR_TIPOS_SERVICIOS(:q, :cursor); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    // Procesa el cursor para obtener todas las filas
    const resultSet = result.outBinds.cursor;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows; // Devuelve un array de objetos con los tipos de servicio encontrados
  } catch (err) {
    console.error("Error en PL/SQL:", err);
    throw new Error("Error al ejecutar bloque PL/SQL.");
  } finally {
    await connection.close();
  }
}

// Funcion que filtra segun el estado recibido como parametro. Utiliza un procedimiento PL/SQL.
export async function searchTiposServiciosByFilterModel(filtro) {

  const connection = await getConnection();

  // Parámetros que se envían al procedimiento PL/SQL
  const binds = {
    filtro,
    result: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT } // Cursor de salida con los resultados
  };

  try {
    // llamada al procedimiento del paquete Oracle
    const result = await connection.execute(
      `BEGIN PKG_TIPOS_SERVICIOS.FILTRAR_TIPOS_SERVICIOS(:filtro, :result); END;`,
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
    throw new Error("Error al filtrar tipos de servicio modelo.");
  } finally {
    await connection.close();
  }
}