import express from 'express';
import { getPersonas } from '../controllers/personaController.js';

const router = express.Router();

// Cuando la ruta /personas sea solicitada, se ejecutará la función 'getPersonas'
router.get('/personas', getPersonas);

export default router;
