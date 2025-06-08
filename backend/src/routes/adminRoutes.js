import express from "express";

import {
    getAdminsController,
    addAdminController,
    updateAdminController,
    deleteAdminController,
    searchAdminController,
    searchAdminControllerByFilter,
} from "../controllers/adminController.js";

const router = express.Router();

// Cuando la ruta /administradores sea solicitada con get, se ejecutará la función 'getCentros' de controller
router.get("/administradores", getAdminsController);
// Cuando la ruta /administradores sea solicitada con post, se ejecutará la función 'addCentro' de controller
router.post("/administradores", addAdminController);
// Cuando la ruta /administradores/:id sea solicitada con put, se ejecutará la función 'updateCentro' de controller
router.put("/administradores/:idAdmin", updateAdminController);
// Cuando la ruta /administradores/:id sea solicitada con delete, se ejecutará la función 'deleteCentro' de controller
router.delete("/administradores/:idAdmin", deleteAdminController);
// Busqueda
// Ejemplo: GET /administradores/search?q=pedro
router.get("/administradores/search", searchAdminController);
// Filtrado
// GET /administradores/filter?status=A
router.get("/administradores/filter", searchAdminControllerByFilter);

export default router;