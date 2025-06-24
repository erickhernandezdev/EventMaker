import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que devuelve los modelos y tipos de equipo obtenidos desde la base de datos
export async function getModelosEquipo() {
  // abrimos la conexión 
  const connection = await getConnection();
  // declaramos dos cursores 
  const binds = {
    p_modelos: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    p_tipos: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
  };
  try {
    const result = await connection.execute(
      `BEGIN PKG_MODELOS.OBTENER_MODELOS(:p_modelos, :p_tipos); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    // almacenar el resultado
    const modelosCursor = result.outBinds.p_modelos;
    const tiposCursor = result.outBinds.p_tipos;

    const modelos = await modelosCursor.getRows();
    const tipos = await tiposCursor.getRows();

    await modelosCursor.close();
    await tiposCursor.close();

    return {
      // revisar que el resultado no sea nulo o indefinido 
      modelos: Array.isArray(modelos) ? modelos : [],
      tipos: Array.isArray(tipos) ? tipos : []
    };
  } catch (error) {
    console.error("Error al obtener modelos y tipos de equipo:", error);
    throw new Error("No se pudo obtener la información de modelos y tipos de equipo.");
  } finally {
    await connection.close();
  }
}

// Función que realiza la consulta que agrega un nuevo modelo a la base de datos
export async function addModeloModel(modeloEquipo) {
  const insertQuery = `
    INSERT INTO MODELOS_EQUIPOS 
    (NOMBRE, MARCA, MODELO, DESCRIPCION, ID_PERSONA, ID_TIPO_EQUIPO)
    VALUES (:1, :2, :3, :4, :5, :6)`;
  const params = [
    modeloEquipo.NOMBRE,
    modeloEquipo.MARCA,
    modeloEquipo.MODELO,
    modeloEquipo.DESCRIPCION,
    modeloEquipo.ID_PERSONA,
    modeloEquipo.ID_TIPO_EQUIPO,
  ];
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(insertQuery, params);

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Modelo de equipo agregado correctamente" };
}

// Función que elimina un modelo de equipo de la base de datos
export async function deleteModeloModel(idModeloEquipo) {
  // Consulta SQL de eliminación usando el ID
  const query = "DELETE FROM MODELOS_EQUIPOS WHERE ID_MODELO_EQUIPO = :1";
  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, [idModeloEquipo]);
  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Modelo de equipo con ID ${idModeloEquipo} eliminado correctamente.` };
}

// Función que actualiza un modelo de equipo en la base de datos
export async function updateModeloModel(idModeloEquipo, nuevosDatos) {
  // Consulta SQL de actualización usando el ID del modelo de servicio
  const query = `
    UPDATE MODELOS_EQUIPOS
    SET NOMBRE = :1,
      MARCA = :2,
      MODELO = :3,
      DESCRIPCION = :4,
      ID_TIPO_EQUIPO = :6
    WHERE ID_MODELO_EQUIPO = :7`;

  const values = [
    nuevosDatos.NOMBRE,
    nuevosDatos.MARCA,
    nuevosDatos.MODELO,
    nuevosDatos.DESCRIPCION,
    nuevosDatos.ID_TIPO_EQUIPO,
    idModeloEquipo
  ];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Modelo de Equipo modificado correctamente." };
}







