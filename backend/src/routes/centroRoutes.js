import express from "express";
import {
  getCentrosController,
  addCentroController,
  updateCentroController,
  deleteCentroController,
  searchCentroController,
  searchCentroControllerByFilter,
} from "../controllers/centroController.js";

const router = express.Router();

// Cuando la ruta /centros sea solicitada con get, se ejecutará la función 'getCentros' de controller
router.get("/centros", getCentrosController);
// Cuando la ruta /centros sea solicitada con post, se ejecutará la función 'addCentro' de controller
router.post("/centros", addCentroController);
// Cuando la ruta /centros/:id sea solicitada con put, se ejecutará la función 'updateCentro' de controller
router.put("/centros/:idCentro", updateCentroController);
// Cuando la ruta /centros/:id sea solicitada con delete, se ejecutará la función 'deleteCentro' de controller
router.delete("/centros/:idCentro", deleteCentroController);
// Busqueda
router.get("/centros/search", searchCentroController);
// Filtrado
router.get("/centros/filter", searchCentroControllerByFilter);

export default router;
