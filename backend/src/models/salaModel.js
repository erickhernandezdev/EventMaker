import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las salas de la base de datos
export async function getSalasModel() {
    // Se establece conexión con la base de datos
    const connection = await getConnection();
    // Consulta SQL que queremos ejecutar
    const query = "SELECT * FROM SALA";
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
        console.log("No se encontraron salas en la base de datos.");
        return [];
    }
}

// Función que agrega una nueva sala a la base de datos
export async function addSalaModel(datosSala) {
    // Se establece conexión con la base de datos
    const connection = await getConnection();
    // Consulta SQL que queremos ejecutar
    const query = `
    INSERT INTO SALAS (NOMBRE, DESCRIPCION, CAPACIDAD)
    VALUES (:1, :2, :3)
  `;

    // Aquí pasamos los valores que se reciben desde el frontend
    const params = [
        datosSala.NOMBRE,
        datosSala.DESCRIPCION,
        datosSala.CAPACIDAD,
    ];

    console.log("LLEGO LA SOLICITUD");
    // 'executeQuery' se encarga de enviar la consulta a la base de datos
    await executeQuery(query, params);

    // Se cierra la conexión con la base de datos
    await connection.close();

    // Retornamos un mensaje que indica que la inserción fue ejecutada
    return { message: "Sala agregada correctamente" };
}

// Función que actualiza un centro en la base de datos
export async function updateSalaModel(idSala, nuevosDatos) {
    // Se establece conexión con la base de datos
    const connection = await getConnection();

    // Consulta SQL de actualización usando el ID de la sala
    const query = `
    UPDATE SALA
    SET NOMBRE = :1, DESCRIPCION = :2, CAPACIDAD = :3
    WHERE ID_SALA = :4
  `;

    // Aquí pasamos los nuevos datos que se reciben desde el frontend
    const values = [nuevosDatos.NOMBRE, nuevosDatos.DESCRIPCION, nuevosDatos.CAPACIDAD, idSala];

    // 'executeQuery' se encarga de enviar la consulta a la base de datos
    await executeQuery(query, values);

    // Se cierra la conexión con la base de datos
    await connection.close();

    // Retornamos un mensaje que indica que la actualización fue ejecutada
    return { message: "Sala modificada correctamente" };
}

// Función que elimina una sala de la base de datos
export async function deleteCentroModel(idSala) {
    // Se establece conexión con la base de datos
    const connection = await getConnection();

    console.log("Valor de ID Sala:", idSala);

    // Consulta SQL de eliminación usando el ID de la Sala
    const query = "DELETE FROM CENTROS_EVENTOS WHERE ID_SALA = :1";
    // Aquí pasamos el ID de la sala que se recibe desde el frontend
    const values = [idSala];

    // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
    await executeQuery(query, values);

    // Se cierra la conexión con la base de datos
    await connection.close();

    // Retornamos un mensaje que indica que la eliminación fue ejecutada
    return { mensaje: `Sala con ID ${idSala} eliminada correctamente.` };
}
