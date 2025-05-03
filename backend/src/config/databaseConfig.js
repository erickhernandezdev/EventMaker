import oracledb from 'oracledb';
import dotenv from 'dotenv';

dotenv.config();

// Inicializar el cliente Oracle con la ubicación del wallet
oracledb.initOracleClient({ walletLocation: process.env.DB_WALLER_LOCATION });

// Función para obtener la conexión
export async function getConnection() {
  return await oracledb.getConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectionString: process.env.DB_CONNECTION_STRING,
  });
}

// Función para ejecutar la consulta 
export async function executeQuery(query, value = [], options = {}) {
  let connection;
  try {
    connection = await getConnection();
    const result = await connection.execute(query, value, options);
    return result;
  } catch (error) {
    console.error("Error al establecer la conexión con la base de datos:", error);
    throw new Error("Error al establecer la conexión con la base de datos: " + error.message);
  }
  finally {
    if (connection) {
      try {
        await connection.close();
      } catch (closeError) {
        console.error("Error al cerrar la conexión:", closeError);
      }
    }
  }
}