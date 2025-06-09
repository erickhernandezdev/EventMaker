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
    INSERT INTO TIPOS_SERVICIOS (NOMBRE, DESCRIPCION, ID_PERSONA, IMAGEN_CARTA)
    VALUES (:1, :2, :3, :4)
  `;

    // Aquí pasamos los valores que se reciben desde el frontend
    const params = [
        datosTiposServicios.NOMBRE,
        datosTiposServicios.DESCRIPCION,
        datosTiposServicios.ID_PERSONA,
        datosTiposServicios.IMAGEN_CARTA,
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
    ID_PERSONA = :3,
    IMAGEN_CARTA = :4
    WHERE ID_TIPO_SERVICIO = :5
  `;

    // Aquí pasamos los nuevos datos que se reciben desde el frontend
    const values = [nuevosDatos.NOMBRE, nuevosDatos.DESCRIPCION, nuevosDatos.ID_PERSONA, nuevosDatos.IMAGEN_CARTA, idTipoServicio];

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

// Función que busca administradores por nombre, apellido o correo
export async function searchTiposServiciosModel(q) {
    const connection = await getConnection();

    const query = `
    SELECT *
    FROM TIPOS_SERVICIOS
    WHERE
    LOWER(NOMBRE)       LIKE '%' || :q || '%'
    ORDER BY ID_TIPO_SERVICIO;
  `;

    const binds = { q };
    const options = { outFormat: oracledb.OUT_FORMAT_OBJECT };

    try {
        const result = await connection.execute(query, binds, options);
        return result.rows; // Devuelve un array de objetos
    } catch {
        throw new Error("Error query.");
    } finally {
        await connection.close();
    }
}

// Funcion que filtra segun el estado recibido como parametro. El manejo de parametros y el filtrado como tal sera realizado en PL/SQL.
export async function searchTiposServiciosByFilterModel(filtro) {
    // --- 
    console.log(`[Modelo] Filtro recibido para la consulta: '${filtro}'`);

    const connection = await getConnection();

    const binds = {
        filtro,
        result: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
    };

    const plsql = `
    DECLARE
      sql_query CLOB;
    BEGIN
      IF :filtro = 'AZ' THEN
        OPEN :result FOR
          SELECT * FROM TIPOS_SERVICIOS
          ORDER BY NOMBRE ASC;

      ELSIF :filtro = 'ZA' THEN
        OPEN :result FOR
          SELECT * FROM TIPOS_SERVICIOS
          ORDER BY NOMBRE DESC;

      ELSIF :filtro = 'INACTIVOS' THEN
        OPEN :result FOR
          SELECT * TIPOS_SERVICIOS
          ORDER BY NOMBRE ASC;

      ELSE
        -- Si el filtro no es válido, retornar vacía
        OPEN :result FOR SELECT * FROM TIPOS_SERVICIOS WHERE 1 = 0;
      END IF;
    END;
  `;

    try {
        const result = await connection.execute(plsql, binds, {
            outFormat: oracledb.OUT_FORMAT_OBJECT,
        });

        const resultSet = result.outBinds.result;
        const rows = await resultSet.getRows();

        // --- 
        console.log(`[Modelo] La consulta PL/SQL para el filtro '${filtro}' devolvió ${rows.length} filas.`);

        await resultSet.close();
        return rows;
    } catch (error) {
        console.error("Error al ejecutar PL/SQL para filtro:", error);
        throw new Error("Error al filtrar salas modelo.");
    } finally {
        await connection.close();
    }
}