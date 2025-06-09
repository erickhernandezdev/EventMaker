import express from "express";
import {
  getServiciosController,
  addServicioController,
  updateServicioController,
  deleteServicioController,
} from "../controllers/serviciosController.js";

const router = express.Router();

// Cuando la ruta /centros sea solicitada con get, se ejecutará la función 'getCentros' de controller
router.get("/servicios", getServiciosController);
// Cuando la ruta /centros sea solicitada con post, se ejecutará la función 'addCentro' de controller
router.post("/servicios", addServicioController);
// Cuando la ruta /centros/:id sea solicitada con put, se ejecutará la función 'updateCentro' de controller
router.put("/servicios/:idServicio", updateServicioController);
// Cuando la ruta /centros/:id sea solicitada con delete, se ejecutará la función 'deleteCentro' de controller
router.delete("/servicios/:idServicio", deleteServicioController);

export default router;
