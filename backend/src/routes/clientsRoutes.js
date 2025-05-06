import express from "express";
import { getClientsList } from "../controllers/clientsController.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";
import { authenticateAdmin } from "../middleware/authenticationRole.js";

const routerClient = express.Router();


routerClient.get("/list", authenticateJWT, authenticateAdmin, getClientsList);
// routerClient.get("/client/:id", getClientById);
// routerClient.get("/client/:id", getClientList);
// routerClient.post("/client/:id/modify", postModifyClient);

export default routerClient;
