import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las personas de la base de datos
export async function getAllPersonas() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM PERSONAS";
  console.log("LLEGO LA SOLICITUD PERSONA");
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

export async function getPersonaByIdModel(id) {
  const connection = await getConnection();
  const query = "SELECT PRIMER_NOMBRE, PRIMER_APELLIDO FROM PERSONAS WHERE ID_PERSONA = :id";
  console.log("LLEGO LA SOLICITUD PERSONA");
  // --- CORRECCIÓN ---
  // Pasa un objeto donde la clave 'id' coincide con la variable ':id' en el query.
  const result = await executeQuery(query, { id: id });

  await connection.close();
  
  if (result.length == 0){
    console.log("Not found in model.")
  }

  return result.length > 0 ? result[0] : "Pedro";
}