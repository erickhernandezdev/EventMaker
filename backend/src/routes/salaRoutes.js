import express from "express";
import {
    getSalasController,
    addSalaController,
    updateSalaController,
    deleteSalaController,
} from "../controllers/salaController.js";

const router = express.Router();

// Cuando la ruta /salas sea solicitada con get, se ejecutará la función 'getSalas' de controller
router.get("/salas", getSalasController);
// Cuando la ruta /salas sea solicitada con post, se ejecutará la función 'addSala' de controller
router.post("/salas", addSalaController);
// Cuando la ruta /salas/:id sea solicitada con put, se ejecutará la función 'updateSala' de controller
router.put("/salas/:idSala", updateSalaController);
// Cuando la ruta /salas/:id sea solicitada con delete, se ejecutará la función 'deleteSala' de controller
router.delete("/salas/:idSala", deleteSalaController);

export default router;
