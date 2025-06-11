import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Get by id.
export async function getCentroIdModel(id) {
  const connection = await getConnection();
  const query = "SELECT NOMBRE FROM CENTROS_EVENTOS WHERE ID_CENTRO_EVENTOS = :id";
  console.log("LLEGO LA SOLICITUD CENTRO eq");
  console.log(id);

  const result = await executeQuery(query, { id: id });

  await connection.close();
  
  if (result.length == 0){
    console.log("Not found in model.")
  }

  return result.length > 0 ? result[0] : null;
}