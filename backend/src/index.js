//import { getConnection } from './config/databaseConfig.js';
import routerLogin from "./routes/loginRoutes.js";
import routerRegister from "./routes/registerRoutes.js"
import routerProfile from "./routes/profileRoutes.js"
import routerClient from "./routes/clientsRoutes.js"
import express from "express";

// Si la variable de entorno `PORT` no está definida, usar el 3000
const PORT = process.env.PORT ?? 3000;

async function runApp() { // TODO: es necesario mantener esta función ???
    // Crear la instancia del servidor 
    const app = express()
    // MIDDLEWARE
    // Interpretar solicitudes POST, PUT o PATCH como un JSON
    app.use(express.json())
    // Agregar las rutas
    app.use("/", routerLogin)
    app.use("/", routerRegister)
    app.use("/", routerProfile)
    app.use("/clients", routerClient)
    // Evitar que Express comparta en HTTP el framework que se está utilizando
    app.disable('x-powered-by')
    // Activar el servidor
    app.listen(PORT, () => {
        console.log(`Server listening on port http://localhost:${PORT}`)
    })


    /*
    let connection;
    try {
        // Usamos la función de conexión de config
        connection = await getConnection();

        // Crear una tabla (si no existe)
        await connection.execute(`begin execute immediate 'drop table nodetab'; exception when others then if sqlcode <> -942 then raise; end if; end;`);
        await connection.execute(`create table nodetab (id number, data varchar2(20))`);

        // Insertar algunas filas
        const sql = `INSERT INTO nodetab VALUES (:1, :2)`;
        const binds = [[1, "First"], [2, "Second"], [3, "Third"], [4, "Fourth"], [5, "Fifth"], [6, "Sixth"], [7, "Seventh"]];
        await connection.executeMany(sql, binds);
        // connection.commit(); // Descomentar para hacer que los datos sean persistentes

        // Consultar los datos insertados
        const result = await connection.execute(`SELECT * FROM nodetab`);
        console.dir(result.rows, { depth: null });

    } catch (err) {
        console.error('Error:', err);
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error('Error cerrando la conexión:', err);
            }
        }
    }
    */
}

runApp();
