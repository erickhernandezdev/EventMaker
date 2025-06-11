import express from "express";

import {
  getTipoController,
  addTipoController,
  updateTipoController,
  deleteTipoController,
  searchTipoController,
  searchTipoControllerByFilter,
} from "../controllers/tipoEquipoController.js";

const routerTipo = express.Router();

// Cuando la ruta sea solicitada con get, se ejecutará la función de controller
routerTipo.get("/tipoEquipo", getTipoController);
// Cuando la ruta sea solicitada con post, se ejecutará la función de controller
routerTipo.post("/tipoEquipo", addTipoController);
// Cuando la ruta sea solicitada con put, se ejecutará la función de controller
routerTipo.put("/tipoEquipo/:idTipoEquipo", updateTipoController);
// Cuando la ruta sea solicitada con delete, se ejecutará la función de controller
routerTipo.delete("/tipoEquipo/:idTipoEquipo", deleteTipoController);
// Busqueda
routerTipo.get("/tipoEquipo/search", searchTipoController);
// Filtrado
routerTipo.get("/tipoEquipo/filter", searchTipoControllerByFilter);

export default routerTipo;