import express from "express";
import {
  getModeloIdController,
} from "../controllers/getModeloController.js";

const router = express.Router();

// Nueva ruta para obtener un modelo por su ID
router.get('/data/:id', getModeloIdController);

export default router;