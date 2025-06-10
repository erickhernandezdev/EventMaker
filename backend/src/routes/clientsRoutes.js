import express from "express";
import { getClientsList, getClientById } from "../controllers/clientsController.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";
import { authenticateAdmin } from "../middleware/authenticationRole.js";
import { deleteAdminController } from "../controllers/adminController.js";

const routerClient = express.Router();


routerClient.get("/list", authenticateJWT, authenticateAdmin, getClientsList);
routerClient.get("/:id", authenticateJWT, authenticateAdmin, getClientById);
// Cuando la ruta /clientes/:id sea solicitada con delete, se ejecutará la función 'deleteAdminController'
// Notar que se está reutilizando la función que se creo para borrar administradores, porque la lógica es la misma. 
routerClient.delete("/:idAdmin", authenticateJWT, authenticateAdmin, deleteAdminController);
// routerClient.get("/client/:id", getClientList);
// routerClient.post("/client/:id/modify", postModifyClient);

export default routerClient;
