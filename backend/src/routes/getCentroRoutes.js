import express from "express";
import {
  getCentroIdController,
} from "../controllers/getCentroController.js";

const router = express.Router();

// Nueva ruta para obtener un centro por su ID
router.get('/data/:id', getCentroIdController);

export default router;