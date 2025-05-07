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

// Función para ejecutar una consulta SQL en la base de datos
export async function executeQuery(query, value = [], options = {}) {
  let connection;
  try {
    connection = await getConnection();
    // Consulta SQl en la que se pasan los valores y las opciones como parámetros
    const result = await connection.execute(query, value, { outFormat: oracledb.OUT_FORMAT_OBJECT, autoCommit: true });
    // Se retornan las filas obtenidas de la ejecución de la consulta
    return result.rows;
  } catch (error) {
    console.error("Error en la base de datos:", error);
    throw new Error("Error en la base de datos: " + error.message);
  } finally {
    // Se cierra la conexión con la base de datos
    if (connection) {
      try {
        await connection.close();
      } catch (closeError) {
        console.error("Error al cerrar la conexión:", closeError);
      }
    }
  }
}

export async function executeQueryGetAll(query, value = [], options = {}) {
  let connection;
  try {
    connection = await getConnection();
    const result = await connection.execute(query, value, options);
    return result;
  } catch (error) {
    console.error("Error en la base de datos:", error);
    throw new Error("Error en la base de datos: " + error.message);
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