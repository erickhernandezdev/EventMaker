// import oracledb from "oracledb";
import { executeQuery } from "../config/databaseConfig.js";

export async function getModelosEquipo() {
    // Consulta SQL que queremos ejecutar
    const query = "SELECT * FROM MODELOS_EQUIPOS";
    // 'executeQuery' se encarga de enviar la consulta a la base de datos
    const result = await executeQuery(query);

    // Si la consulta devuelve resultados, los retornamos
    // Si no, retornamos un mensaje indicando que no se encontraron resultados
    if (result && result.length > 0) {
        return result;
    } else {
        console.log("No se encontraron Modelos de Equipos en la base de datos.");
        return [];
    }
}






