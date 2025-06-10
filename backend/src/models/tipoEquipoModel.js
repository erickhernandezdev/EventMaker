import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

export async function getTipoModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM TIPOS_EQUIPOS";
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
    console.log("No se encontraron Tipos de equipos en la base de datos.");
    return [];
  }
}

// Función que busca tipos de equipos por nombre, descripción o nombre del creador
export async function searchTiposModel(searchTerm) {
  const connection = await getConnection();

  const query = `
    SELECT TE.*, P.PRIMER_NOMBRE, P.PRIMER_APELLIDO
    FROM CENTRO_EVENTOS.TIPOS_EQUIPOS TE
    JOIN CENTRO_EVENTOS.PERSONAS P ON TE.ID_PERSONA = P.ID_PERSONA
    WHERE 
      LOWER(TE.NOMBRE) LIKE '%' || :searchTerm || '%' OR
      LOWER(TE.DESCRIPCION) LIKE '%' || :searchTerm || '%' OR
      LOWER(P.PRIMER_NOMBRE) LIKE '%' || :searchTerm || '%' OR
      LOWER(P.PRIMER_APELLIDO) LIKE '%' || :searchTerm || '%'
    ORDER BY TE.ID_TIPO_EQUIPO
  `;

  const binds = { searchTerm: searchTerm.toLowerCase() };
  const options = { outFormat: oracledb.OUT_FORMAT_OBJECT };

  try {
    const result = await connection.execute(query, binds, options);
    return result.rows;
  } catch (error) {
    throw new Error("Error query de tipos de equipos.");
  } finally {
    await connection.close();
  }
}

// Función que agrega un nuevo Tipo a la base de datos
export async function addTipoModel(datosTipoEquipo) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Verificamos si ya existe un tipo de equipo con el mismo nombre
  const checkQuery =
    `SELECT COUNT(1) AS TOTAL_TIPO_EQUIPO
    FROM CENTRO_EVENTOS.TIPOS_EQUIPOS
    WHERE LOWER(NOMBRE) = LOWER(:nombre)`;

  const checkResult = await connection.execute(checkQuery, { nombre: datosTipoEquipo.NOMBRE });

  const total = checkResult.rows[0].TOTAL_TIPO_EQUIPO;
  if (total > 0) {
    await connection.close();
    throw new Error("Ya existe el nombre de ese tipo de equipo.");
  }

  // Consulta SQL que queremos ejecutar
  const insertQuery = `
  INSERT INTO CENTRO_EVENTOS.TIPOS_EQUIPOS (NOMBRE, DESCRIPCION, ID_PERSONA)
  VALUES (:nombre, :descripcion, :idPersona)`;

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = {
    nombre: datosTipoEquipo.NOMBRE,
    descripcion: datosTipoEquipo.DESCRIPCION,
    idPersona: datosTipoEquipo.ID_PERSONA,
  };


  console.log("LLEGO LA SOLICITUD query en TIPO EQUIPO MODEL");

  try {
    // 'executeQuery' se encarga de enviar la consulta a la base de datos
    await executeQuery(insertQuery, params);
    // Retornamos un mensaje que indica que la inserción fue ejecutada
    return { message: "Tipo de equipo agregado correctamente" };
  } catch (error) {
    throw new Error("Error en insertar tipos de equipos.");
  } finally {
    // Se cierra la conexión con la base de datos
    await connection.close();
  }
}

// Función que actualiza un tipo de equipo en la base de datos
export async function updateTipoModel(idTipoEquipo, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Validar si se intenta usar un nombre ya empleado, por ejemplo "Computadora" que ya está en otro registro.
  const checkQuery = `
    SELECT COUNT(1) AS TOTAL 
    FROM CENTRO_EVENTOS.TIPOS_EQUIPOS 
    WHERE LOWER(NOMBRE) = LOWER(:nombre) AND ID_TIPO_EQUIPO != :id
  `;
  const checkResult = await connection.execute(checkQuery, {
    nombre: nuevosDatos.NOMBRE,
    id: idTipoEquipo,
  });

  const total = checkResult.rows[0].TOTAL;
  if (total > 0) {
    await connection.close();
    throw new Error("Ya existe otro tipo de equipo con ese nombre.");
  }

  // Consulta SQL de actualización usando el ID del tipo de equipo
  const query = `
    UPDATE CENTRO_EVENTOS.TIPOS_EQUIPOS
    SET NOMBRE = :nombre,
      DESCRIPCION = :descripcion,
      ID_PERSONA = :idPersona
    WHERE ID_TIPO_EQUIPO = :idTipoEquipo
  `;

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const params = {
    nombre: nuevosDatos.NOMBRE,
    descripcion: nuevosDatos.DESCRIPCION,
    idPersona: nuevosDatos.ID_PERSONA,
    idTipoEquipo: idTipoEquipo,
  };

  try {
    await connection.execute(query, params);
    return { message: "Tipo de equipo modificado correctamente" };
  } catch (error) {
    throw new Error("Error al actualizar tipo de equipo ");
  } finally {
    await connection.close();
  }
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
