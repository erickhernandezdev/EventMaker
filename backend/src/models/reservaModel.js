import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que devuelve la información necesaria para realizar una reserva 
export async function getSalaInfModel(idSala) {
  // Abrimos la conexión con la bd
  const connection = await getConnection();

  const binds = {
    p_id_sala: idSala,
    // declaramos los cursores donde se va a recibir el resultado
    cur_sala: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    cur_ocupacion: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    cur_servicios: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    cur_tipos_evento: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
  };

  try {
    // Realizamos la consulta usando la función almacenada PL/SQL
    const result = await connection.execute(
      `BEGIN PKG_RESERVAS.OBTENER_DETALLE_SALA_Y_SERVICIOS(
        :p_id_sala,
        :cur_sala,
        :cur_ocupacion,
        :cur_servicios,
        :cur_tipos_evento
      ); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const salaCursor = result.outBinds.cur_sala;
    const ocupacionCursor = result.outBinds.cur_ocupacion;
    const serviciosCursor = result.outBinds.cur_servicios;
    const tiposEventoCursor = result.outBinds.cur_tipos_evento;
    // obtenemos el resultado 
    const sala = await salaCursor.getRows();
    const ocupacion = await ocupacionCursor.getRows();
    const servicios = await serviciosCursor.getRows();
    const tiposEvento = await tiposEventoCursor.getRows();
    // Cerramos los cursores 
    await salaCursor.close();
    await ocupacionCursor.close();
    await serviciosCursor.close();
    await tiposEventoCursor.close();

    return {
      // regresamos el resultado, si está vacío, devolvemos un array vació
      // Esto evita ciertos bugs en el front 
      sala: Array.isArray(sala) ? sala : [],
      ocupacion: Array.isArray(ocupacion) ? ocupacion : [],
      servicios: Array.isArray(servicios) ? servicios : [],
      tiposEvento: Array.isArray(tiposEvento) ? tiposEvento : []
    };
  } catch (error) {
    console.error("Error al obtener la información de la sala:", error);
    throw new Error("No se pudo obtener la información de la sala.");
  } finally {
    await connection.close();
  }
}

export async function getSalasLibresModel(idSalaExcluir, fechaInicio, fechaFin) {
  // Consulta SQL que queremos ejecutar

  const query = `
    SELECT ID_SALA, NOMBRE, DESCRIPCION, CAPACIDAD, PISO, PRECIO_BASE_HORA
    FROM SALAS S
    WHERE S.ID_SALA != :idSalaExcluir
    AND S.DISPONIBLE = 0
    AND NOT EXISTS (
      SELECT 1
      FROM REGISTRO_SALA R
      WHERE R.ID_SALA = S.ID_SALA
        AND (FROM_TZ(CAST(R.FECHA_HORA_INICIO AS TIMESTAMP), 'UTC') AT TIME ZONE 'America/Costa_Rica') < :fechaFin
        AND (FROM_TZ(CAST(R.FECHA_HORA_FINAL AS TIMESTAMP), 'UTC') AT TIME ZONE 'America/Costa_Rica') > :fechaInicio
    )`;

  const values = {
    idSalaExcluir,
    fechaFin: new Date(fechaFin),
    fechaInicio: new Date(fechaInicio),
  };
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query, values);

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    return [];
  }
}



