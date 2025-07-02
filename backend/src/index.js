import routerLogin from "./routes/loginRoutes.js";
import routerRegister from "./routes/registerRoutes.js";
import personasRoutes from './routes/personaRoutes.js';
import centroRoutes from './routes/centroRoutes.js';
import routerProfile from "./routes/profileRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import salasRoutes from "./routes/salaRoutes.js";
import tiposServiciosRoutes from "./routes/tiposServiciosRoutes.js";
import serviciosRoutes from "./routes/serviciosRoutes.js";
import routerClient from "./routes/clientsRoutes.js"
import equipoRoutes from "./routes/equipoRoutes.js"
import routerTipo from "./routes/tipoEquipoRoutes.js";
import getCentroRoutes from "./routes/getCentroRoutes.js"
import getModeloRoutes from "./routes/getModeloRoutes.js"
import routerModelo from "./routes/modeloEquipoRoutes.js";
import routerHistorialAdmin from "./routes/historialAdminRoutes.js";
import reservaRoutes from "./routes/reservaRoutes.js";

import tipoEventoRoutes from "./routes/tipoEventoRoutes.js";
import express from "express";
import stripeRoutes from "./routes/stripeRoutes.js";
import cors from 'cors';

// Si la variable de entorno `PORT` no está definida, usar el 3000
const PORT = process.env.PORT ?? 3000;

async function runApp() {
    // Crear la instancia del servidor
    const app = express();
    // Se habilita CORS para permitir solicitudes desde dominios diferentes
    app.use(cors());

    // MIDDLEWARE
    app.use(express.json());

    // Agregar las rutas
    // Cuando se hagan solicitudes a "/", serán manejadas por routerLogin
    app.use("/api", routerLogin);
    // Cuando se hagan solicitudes a "/", serán manejadas por routerRegister
    app.use("/api", routerRegister);
    app.use("/api", routerProfile);
    app.use("/api/reservaClientes", routerHistorialAdmin)

    app.use("/api/modelosEquipo", routerModelo);
    // Cuando se hagan solicitudes a "/api/personas", serán manejadas por personaRoutes
    app.use("/api/personas", personasRoutes);
    app.use("/api/centros", getCentroRoutes);
    app.use("/api/modelo", getModeloRoutes);
    app.use("/api/reserva", reservaRoutes);
    app.use("/api", centroRoutes);
    app.use("/api", adminRoutes);
    app.use("/api", salasRoutes);
    app.use("/api", tiposServiciosRoutes);
    app.use("/api", serviciosRoutes);
    app.use("/api", equipoRoutes);
    app.use("/api", routerTipo);
    app.use("/api", tipoEventoRoutes);

    app.use("/api/clients", routerClient);
    app.use("/api/modelosEquipo", routerModelo);

    app.use("/api", stripeRoutes);

    // Evitar que Express comparta en HTTP el framework que se está utilizando
    app.disable('x-powered-by');

    // Activar el servidor
    app.listen(PORT, () => {
        console.log(`Server listening on port http://localhost:${PORT}`);
    });
}

runApp();
