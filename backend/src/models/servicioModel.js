import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las personas de la base de datos
export async function getServiciosModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = `
    SELECT s.*, 
           ts.NOMBRE AS NOMBRE_TIPO_SERVICIO, 
           p.CORREO_ELECTRONICO AS CORREO_ELECTRONICO_PERSONA
    FROM CENTRO_EVENTOS.SERVICIOS s
    INNER JOIN CENTRO_EVENTOS.TIPOS_SERVICIOS ts ON s.ID_TIPO_SERVICIO = ts.ID_TIPO_SERVICIO
    INNER JOIN CENTRO_EVENTOS.PERSONAS p ON s.ID_PERSONA = p.ID_PERSONA
  `;
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron servicios en la base de datos.");
    return [];
  }
}

// Función que agrega un nuevo servicio a la base de datos
export async function addServicioModel(datosServicio) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = `
    INSERT INTO CENTRO_EVENTOS.SERVICIOS (NOMBRE, DESCRIPCION, PRECIO_UNIDAD_SERVICIO, ID_PERSONA, ID_TIPO_SERVICIO)
    VALUES (:1, :2, :3, :4, :5)
  `;

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = [
    datosServicio.NOMBRE,
    datosServicio.DESCRIPCION,
    datosServicio.PRECIO_UNIDAD_SERVICIO,
    datosServicio.ID_PERSONA,
    datosServicio.ID_TIPO_SERVICIO,
  ];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, params);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Servicio agregado correctamente" };
}

// Función que actualiza un servicio en la base de datos
export async function updateServicioModel(idServicio, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del servicio
  const query = `
    UPDATE CENTRO_EVENTOS.SERVICIOS 
    SET NOMBRE = :1, DESCRIPCION = :2, DISPONIBLE = :3, PRECIO_UNIDAD_SERVICIO = :4
    WHERE ID_SERVICIO = :5
  `;

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values = [
    nuevosDatos.nombre,
    nuevosDatos.descripcion,
    nuevosDatos.disponible,
    nuevosDatos.precio,
    idServicio,
  ];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Servicio modificado correctamente" };
}

// Función que elimina un servicio de la base de datos
export async function deleteServicioModel(idServicio) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de eliminación usando el ID del servicio
  const query = "DELETE FROM CENTRO_EVENTOS.SERVICIOS WHERE ID_SERVICIO = :1";
  // Aquí pasamos el ID del servicio que se recibe desde el frontend
  const values = [idServicio];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Servicio con ID ${idServicio} eliminado correctamente.` };
}
