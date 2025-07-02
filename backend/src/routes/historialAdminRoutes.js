import express from "express";
import { authenticateAdmin } from "../middleware/authenticationRole.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";

import {
  getHistorialAdminController,
  //deleteHistorialAdminController,
  //searchHistorialAdminModel,
  //searchHistorialAdminControllerByFilter
} from "../controllers/historialAdminController.js";
const routerHistorialAdmin = express.Router();

// Cuando la ruta sea solicitada con get, se ejecutará la función de controller
routerHistorialAdmin.get("/", authenticateJWT, authenticateAdmin, getHistorialAdminController);

/*
// Cuando la ruta sea solicitada con delete, se ejecutará la función de controller
routerHistorialAdmin.delete("/:idReserva", authenticateJWT, authenticateAdmin, deleteHistorialAdminController);
// Búsqueda
routerHistorialAdmin.get("/reservaClientes/search", authenticateJWT, authenticateAdmin, searchHistorialAdminModel);
// Filtrado
routerHistorialAdmin.get("/reservaClientes/filter", authenticateJWT, authenticateAdmin, searchHistorialAdminControllerByFilter);
 */

export default routerHistorialAdmin;