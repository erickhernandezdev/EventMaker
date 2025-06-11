import express from 'express';

import { getPersonas } from '../controllers/personaController.js';
import { getPersonaByIdController } from '../controllers/personaController.js';

const router = express.Router();

// ruta para obtener una persona por su ID
router.get("/personas/:id", getPersonaByIdController);
// Cuando la ruta /personas sea solicitada, se ejecutará la función 'getPersonas'
router.get('/personas', getPersonas);

export default router;
