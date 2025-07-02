import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";

/*
export async function getHistorialAdminModel() {
  // Consulta SQL que queremos ejecutar
  const query = `
  SELECT 
    r.ID_RESERVACION,
    r.FECHA_INICIO,
    r.FECHA_FINAL,
    r.ESTADO,
    t.NOMBRE AS TIPO_EVENTO,
    p.PRIMER_NOMBRE, 
    p.PRIMER_APELLIDO, 
    p.CORREO_ELECTRONICO
  FROM CENTRO_EVENTOS.RESERVACIONES r
  JOIN CENTRO_EVENTOS.TIPOS_EVENTOS t 
    ON r.ID_TIPO_EVENTO = t.ID_TIPO_EVENTO
  JOIN CENTRO_EVENTOS.PERSONAS p 
    ON r.ID_PERSONA = p.ID_PERSONA`;
  console.log("LLEGO LA SOLICITUD reservacion model");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron reservaciones en la base de datos.");
    return [];
  }
}
*/
// Función que obtiene toda la información necesaria para mostrar el historial de reservas
export async function getHistorialAdminModel() {
  const connection = await getConnection();

  const binds = {
    p_reservas: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    p_servicios: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    p_salas: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
  };

  try {
    // llamamos un procedimiento PL/SQL que nos devuelve toda la información de las reservas en 3 cursores por separados
    const result = await connection.execute(
      `BEGIN 
        CENTRO_EVENTOS.PKG_HIST_ADM_P.OBTENER_RESERVAS_HISTORICO(
          :p_reservas,
          :p_servicios,
          :p_salas
        ); 
      END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const reservasCursor = result.outBinds.p_reservas;
    const serviciosCursor = result.outBinds.p_servicios;
    const salasCursor = result.outBinds.p_salas;

    const reservas = await reservasCursor.getRows();
    const servicios = await serviciosCursor.getRows();
    const salas = await salasCursor.getRows();

    await reservasCursor.close();
    await serviciosCursor.close();
    await salasCursor.close();
    // se devuelve un objeto con tres arreglos
    return {
      reservas: Array.isArray(reservas) ? reservas : [],
      servicios: Array.isArray(servicios) ? servicios : [],
      salas: Array.isArray(salas) ? salas : []
    };
  } catch (error) {
    console.error("Error al obtener el histórico de reservaciones:", error);
    throw new Error("No se pudo obtener el histórico de reservaciones.");
  } finally {
    await connection.close();
  }
}

// Función que elimina una reservación de la base de datos
export async function deleteHistorialAdminModel(idReservacion) {
  const connection = await getConnection();
  try {
    await connection.execute("BEGIN");

    // Eliminar nietos
    await executeQuery(`
      DELETE FROM CENTRO_EVENTOS.PAGOS 
      WHERE ID_FACTURA IN (
        SELECT ID_FACTURA FROM CENTRO_EVENTOS.FACTURAS 
        WHERE ID_RESERVACION = :1
      )`, [idReservacion]);

    await executeQuery(`
      DELETE FROM CENTRO_EVENTOS.DETALLE_FACTURAS 
      WHERE ID_FACTURA IN (
        SELECT ID_FACTURA FROM CENTRO_EVENTOS.FACTURAS 
        WHERE ID_RESERVACION = :1
      )`, [idReservacion]);

    // Eliminación de los hijos
    await executeQuery("DELETE FROM CENTRO_EVENTOS.FACTURAS WHERE ID_RESERVACION = :1", [idReservacion]);
    await executeQuery("DELETE FROM CENTRO_EVENTOS.REGISTROS_SERVICIOS WHERE ID_RESERVACION = :1", [idReservacion]);
    await executeQuery("DELETE FROM CENTRO_EVENTOS.REGISTRO_SALA WHERE ID_RESERVACION = :1", [idReservacion]);

    // Eliminar reservación
    await executeQuery("DELETE FROM CENTRO_EVENTOS.RESERVACIONES WHERE ID_RESERVACION = :1", [idReservacion]);

    await connection.commit();
    return { mensaje: `Reservación con ID ${idReservacion} y sus dependencias eliminadas.` };
  } catch (error) {
    await connection.rollback();
    console.error("Error al eliminar reservación:", error);
    throw error;
  } finally {
    await connection.close();
  }
}

// Función que busca tipo de equipo por nombre
// Se comunica con una función PL/SQL en un paquete Oracle
export async function searchHistorialAdminModel(q) {
  const connection = await getConnection();

  const binds = {
    busqueda: q,
    resultado: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
  };

  try {
    const result = await connection.execute(
      `BEGIN PKG_RESERVACIONES.BUSCAR_RESERVACIONES(:busqueda, :resultado); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const resultSet = result.outBinds.resultado;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows;
  } catch (err) {
    console.error('Error en PL/SQL al buscar reservaciones:', err);
    throw new Error('Error al ejecutar búsqueda de reservaciones.');
  } finally {
    await connection.close();
  }
}

// Funcion que filtra segun el estado recibido como parametro.
// Utiliza PL/SQL.
export async function searchHistorialAdminByFilterModel(orden) {
  const connection = await getConnection();

  const binds = {
    orden,
    resultado: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
  };

  try {
    const result = await connection.execute(
      `BEGIN PKG_RESERVACIONES.FILTRAR_RESERVACIONES(:orden, :resultado); END;`,
      binds,
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const resultSet = result.outBinds.resultado;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows;
  } catch (err) {
    console.error('Error en PL/SQL al filtrar reservaciones:', err);
    throw new Error('Error al ejecutar filtro de reservaciones.');
  } finally {
    await connection.close();
  }
}
