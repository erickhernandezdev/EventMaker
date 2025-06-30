import express from "express";
import { authenticateClient } from "../middleware/authenticationRole.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";

import {
    getSalaInfController,
} from "../controllers/reservaController.js";
const reservaRoutes = express.Router();


// Cuando la ruta sea solicitada con get, se ejecutará la función de controller
reservaRoutes.get("/:idSala", authenticateJWT, authenticateClient, getSalaInfController);

export default reservaRoutes;