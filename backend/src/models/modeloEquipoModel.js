import oracledb from "oracledb";
import { getConnection } from "../config/databaseConfig.js";

/*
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
}*/

export async function getModelosEquipo() {
    // abrimos la conexión 
    const connection = await getConnection();
    // declaramos dos cursores 
    const binds = {
        p_modelos: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
        p_tipos: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
    };
    try {
        const result = await connection.execute(
            `BEGIN PKG_MODELOS.OBTENER_MODELOS(:p_modelos, :p_tipos); END;`,
            binds,
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        // almacenar el resultado
        const modelosCursor = result.outBinds.p_modelos;
        const tiposCursor = result.outBinds.p_tipos;

        const modelos = await modelosCursor.getRows();
        const tipos = await tiposCursor.getRows();

        await modelosCursor.close();
        await tiposCursor.close();

        return {
            // revisar que el resultado no sea nulo o indefinido 
            modelos: Array.isArray(modelos) ? modelos : [],
            tipos: Array.isArray(tipos) ? tipos : []
        };
    } catch (error) {
        console.error("Error al obtener modelos y tipos de equipo:", error);
        throw new Error("No se pudo obtener la información de modelos y tipos de equipo.");
    } finally {
        await connection.close();
    }
}






