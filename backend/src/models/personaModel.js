import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las personas de la base de datos
export async function getAllPersonas() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM PERSONAS";
  console.log("LLEGO LA SOLICITUD");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Se cierra la conexión con la base de datos
  await connection.close();

  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron personas en la base de datos.");
    return [];
  }
}
