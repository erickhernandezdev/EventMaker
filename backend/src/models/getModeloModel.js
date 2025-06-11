import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Get by id.
export async function getModeloIdModel(id) {
  const connection = await getConnection();
  const query = "SELECT NOMBRE FROM MODELOS_EQUIPOS WHERE ID_MODELO_EQUIPO = :id";
  console.log("LLEGO LA SOLICITUD CENTRO mod");
  console.log(id);

  const result = await executeQuery(query, { id: id });

  await connection.close();
  
  if (result.length == 0){
    console.log("Not found in model.")
  }

  return result.length > 0 ? result[0] : null;
}