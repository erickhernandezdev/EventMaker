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
