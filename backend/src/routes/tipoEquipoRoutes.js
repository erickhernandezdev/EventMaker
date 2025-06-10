import express from "express";

import {
  getTipoController,
  addTipoController,
  updateTipoController,
  deleteTipoController,
  searchTipoController,
} from "../controllers/tipoEquipoController.js";

const routerTipo = express.Router();

// Cuando la ruta sea solicitada con get, se ejecutará la función de controller
routerTipo.get("/", getTipoController);
// Cuando la ruta sea solicitada con post, se ejecutará la función de controller
routerTipo.post("/", addTipoController);
// Cuando la ruta sea solicitada con put, se ejecutará la función de controller
routerTipo.put("/:idTipoEquipo", updateTipoController);
// Cuando la ruta sea solicitada con delete, se ejecutará la función de controller
routerTipo.delete("/:idTipoEquipo", deleteTipoController);
// Busqueda
// Ejemplo: GET /tipoEquipo/search?q=pedro
routerTipo.get("/search", searchTipoController);

export default routerTipo;