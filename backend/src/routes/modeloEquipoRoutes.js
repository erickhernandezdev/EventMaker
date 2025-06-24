import express from "express";
import { authenticateAdmin } from "../middleware/authenticationRole.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";

import {
    getModeloController,
    addModeloController,
    updateModeloController,
    deleteModeloController,
    searchModeloController,
    filterModeloController
} from "../controllers/modeloEquipoController.js";
const routerModelo = express.Router();

// Cuando la ruta sea solicitada con get, se ejecutará la función de controller
routerModelo.get("/", authenticateJWT, authenticateAdmin, getModeloController);
// Cuando la ruta sea solicitada con post, se ejecutará la función de controller
routerModelo.post("/", authenticateJWT, authenticateAdmin, addModeloController);
// Cuando la ruta sea solicitada con put, se ejecutará la función de controller
routerModelo.put("/:idModeloEquipo", updateModeloController);
// Cuando la ruta sea solicitada con delete, se ejecutará la función de controller
routerModelo.delete("/:idModeloEquipo", authenticateJWT, authenticateAdmin, deleteModeloController);
// Búsqueda
// Ejemplo: GET /modeloEquipo/search?q=samsung
routerModelo.get("/search", authenticateJWT, authenticateAdmin, searchModeloController);
// Filtrado
routerModelo.get("/filter", authenticateJWT, authenticateAdmin, filterModeloController);


export default routerModelo;