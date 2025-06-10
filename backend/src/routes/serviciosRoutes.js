import express from "express";
import {
  getServiciosController,
  addServicioController,
  updateServicioController,
  deleteServicioController,
  searchServicioController,
  searchServicioControllerByFilter,
} from "../controllers/serviciosController.js";

const router = express.Router();

// Cuando la ruta /servicios sea solicitada con get, se ejecutará la función 'getServicios' de controller
router.get("/servicios", getServiciosController);
// Cuando la ruta /servicios sea solicitada con post, se ejecutará la función 'addServicio' de controller
router.post("/servicios", addServicioController);
// Cuando la ruta /servicios/:id sea solicitada con put, se ejecutará la función 'updateServicio' de controller
router.put("/servicios/:idServicio", updateServicioController);
// Cuando la ruta /servicios/:id sea solicitada con delete, se ejecutará la función 'deleteServicio' de controller
router.delete("/servicios/:idServicio", deleteServicioController);
// Busqueda
router.get("/servicios/search", searchServicioController);
// Filtrado
router.get("/servicios/filter", searchServicioControllerByFilter);

export default router;
