import express from "express";
import {
  getTiposEventosController,
  addTipoEventoController,
  updateTipoEventoController,
  deleteTipoEventoController,
  searchTipoEventoController,
  searchTipoEventoControllerByFilter,
} from "../controllers/tipoEventoController.js";

const router = express.Router();

// Cuando la ruta /tiposEventos sea solicitada con get, se ejecutará la función 'gettiposEventos' de controller
router.get("/tiposEventos", getTiposEventosController);
// Cuando la ruta /tiposEventos sea solicitada con post, se ejecutará la función 'addServicio' de controller
router.post("/tiposEventos", addTipoEventoController);
// Cuando la ruta /tiposEventos/:id sea solicitada con put, se ejecutará la función 'updateServicio' de controller
router.put("/tiposEventos/:idTipoEvento", updateTipoEventoController);
// Cuando la ruta /tiposEventos/:id sea solicitada con delete, se ejecutará la función 'deleteServicio' de controller
router.delete("/tiposEventos/:idTipoEvento", deleteTipoEventoController);
// Busqueda
router.get("/tiposEventos/search", searchTipoEventoController);
// Filtrado
router.get("/tiposEventos/filter", searchTipoEventoControllerByFilter);

export default router;
