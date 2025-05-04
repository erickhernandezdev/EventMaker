import { getAllPersonas } from '../models/personaModel.js';

// Controlador que será usado para manejar la solicitud HTTP
export const getPersonas = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos de las personas desde la base de datos
    const personas = await getAllPersonas();
    // Se envia la respuesta en formato JSON con los datos de las personas
    res.json(personas);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener personas" });
  }
};
