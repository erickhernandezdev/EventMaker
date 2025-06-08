import express from "express";
import {
    getTiposServiciosController,
    addTiposServiciosController,
    updateTiposServiciosController,
    deleteTiposServiciosController,
} from "../controllers/tiposServiciosController.js";

const router = express.Router();

// Cuando la ruta /tiposServicios sea solicitada con get, se ejecutará la función 'getTiposServicios' de controller
router.get("/tiposServicios", getTiposServiciosController);
// Cuando la ruta /salas sea solicitada con post, se ejecutará la función 'addSala' de controller
router.post("/tiposServicios", addTiposServiciosController);
// Cuando la ruta /tiposServicios/:id sea solicitada con put, se ejecutará la función 'updateTiposServicios' de controller
router.put("/tiposServicios/:idTipoServicio", updateTiposServiciosController);
// Cuando la ruta /salas/:id sea solicitada con delete, se ejecutará la función 'deleteSala' de controller
router.delete("/tiposServicios/:idTipoServicio", deleteTiposServiciosController);

export default router;
