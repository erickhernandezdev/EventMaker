import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las personas de la base de datos
export async function getCentrosModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM CENTROS_EVENTOS";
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
    console.log("No se encontraron centros en la base de datos.");
    return [];
  }
}

// Función que agrega un nuevo centro a la base de datos
export async function addCentroModel(datosCentro) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = `
    INSERT INTO CENTROS_EVENTOS (NOMBRE, DESCRIPCION, ID_DISTRITO, ID_PERSONA)
    VALUES (:1, :2, :3, :4)
  `;

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = [
    datosCentro.NOMBRE,
    datosCentro.DESCRIPCION,
    datosCentro.ID_DISTRITO,
    datosCentro.ID_PERSONA,
  ];

  console.log("LLEGO LA SOLICITUD");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, params);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Centro agregado correctamente" };
}

// Función que actualiza un centro en la base de datos
export async function updateCentroModel(idCentro, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del centro
  const query = `
    UPDATE CENTROS_EVENTOS 
    SET NOMBRE = :1, DESCRIPCION = :2 
    WHERE ID_CENTRO_EVENTOS = :3
  `;

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values = [nuevosDatos.NOMBRE, nuevosDatos.DESCRIPCION, idCentro];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Centro modificado correctamente" };
}

// Función que elimina un centro de la base de datos
export async function deleteCentroModel(idCentro) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  console.log("Valor de ID centro:", idCentro);

  // Consulta SQL de eliminación usando el ID del centro
  const query = "DELETE FROM CENTROS_EVENTOS WHERE ID_CENTRO_EVENTOS = :1";
  // Aquí pasamos el ID del centro que se recibe desde el frontend
  const values = [idCentro];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Centro con ID ${idCentro} eliminado correctamente.` };
}
