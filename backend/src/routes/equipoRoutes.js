import express from "express";

import {
    getEquiposController,
    addEquipoController,
    updateEquipoController,
    deleteEquipoController,
    searchEquipoController,
    searchEquipoControllerByFilter,
} from "../controllers/equipoController.js";

const router = express.Router();

router.get("/equipos", getEquiposController);
router.post("/equipos", addEquipoController);
router.put("/equipos/:idEquipo", updateEquipoController);
router.delete("/equipos/:idEquipo", deleteEquipoController);
// Busqueda
// Ejemplo: GET /equipos/search?q=pedro
router.get("/equipos/search", searchEquipoController);
// Filtrado
// GET /equipos/filter?status=A
router.get("/equipos/filter", searchEquipoControllerByFilter);

export default router;