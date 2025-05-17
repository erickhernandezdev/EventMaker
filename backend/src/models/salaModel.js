import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las salas de la base de datos
export async function getSalasModel() {
    // Se establece conexión con la base de datos
    const connection = await getConnection();
    // Consulta SQL que queremos ejecutar
    const query = "SELECT * FROM SALAS";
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
    INSERT INTO SALAS (CAPACIDAD, NOMBRE, DESCRIPCION, NUMERO_SALA, PISO, DISPONIBLE, PRECIO_BASE_HORA, ID_CENTRO_EVENTOS, ID_PERSONA)
    VALUES (:1, :2, :3, :4, :5, :6, :7, :8, :9)
  `;

    // Aquí pasamos los valores que se reciben desde el frontend
    const params = [
        datosSala.CAPACIDAD,
        datosSala.NOMBRE,
        datosSala.DESCRIPCION,
        datosSala.NUMERO_SALA,
        datosSala.PISO,
        datosSala.DISPONIBLE,
        datosSala.PRECIO_BASE_HORA,
        datosSala.ID_CENTRO_EVENTOS,
        datosSala.ID_PERSONA,
    ];

    console.log("LLEGO LA SOLICITUD");
    // 'executeQuery' se encarga de enviar la consulta a la base de datos
    await executeQuery(query, params);

    // Se cierra la conexión con la base de datos
    await connection.close();

    // Retornamos un mensaje que indica que la inserción fue ejecutada
    return { message: "Sala agregada correctamente" };
}

// Función que actualiza una sala en la base de datos
export async function updateSalaModel(idSala, nuevosDatos) {
    // Se establece conexión con la base de datos
    const connection = await getConnection();

    // Consulta SQL de actualización usando el ID de la sala
    const query = `
    UPDATE SALAS
    SET CAPACIDAD = :1,  
    NOMBRE = :2, 
    DESCRIPCION = :3,  
    NUMERO_SALA = :4,
    PISO = :5,
    DISPONIBLE = :6,
    PRECIO_BASE_HORA = :7, 
    ID_CENTRO_EVENTOS = :8,
    ID_PERSONA = :9
    WHERE ID_SALA = :10
  `;

    // Aquí pasamos los nuevos datos que se reciben desde el frontend
    const values = [nuevosDatos.CAPACIDAD, nuevosDatos.NOMBRE, nuevosDatos.DESCRIPCION, nuevosDatos.NUMERO_SALA, nuevosDatos.PISO, nuevosDatos.DISPONIBLE, nuevosDatos.PRECIO_BASE_HORA, nuevosDatos.ID_CENTRO_EVENTOS, nuevosDatos.ID_PERSONA, idSala];

    // 'executeQuery' se encarga de enviar la consulta a la base de datos
    await executeQuery(query, values);

    // Se cierra la conexión con la base de datos
    await connection.close();

    // Retornamos un mensaje que indica que la actualización fue ejecutada
    return { message: "Sala modificada correctamente" };
}

// Función que elimina una sala de la base de datos
export async function deleteSalaModel(idSala) {
    // Se establece conexión con la base de datos
    const connection = await getConnection();

    console.log("Valor de ID Sala:", idSala);

    // Consulta SQL de eliminación usando el ID de la Sala
    const query = "DELETE FROM SALAS WHERE ID_SALA = :1";
    // Aquí pasamos el ID de la sala que se recibe desde el frontend
    const values = [idSala];

    // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
    await executeQuery(query, values);

    // Se cierra la conexión con la base de datos
    await connection.close();

    // Retornamos un mensaje que indica que la eliminación fue ejecutada
    return { mensaje: `Sala con ID ${idSala} eliminada correctamente.` };
}
