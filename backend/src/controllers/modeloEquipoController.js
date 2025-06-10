import { getModelosEquipo } from "../models/modeloEquipoModel.js";

// Se encarga de obtener todos los modelos de equipo de la base de datos
export const getModeloController = async (req, res) => {
    try {
        // Llamamos a la función para obtener los datos desde la base de datos
        const tipo = await getModelosEquipo();
        // Se envia la respuesta en formato JSON con los datos
        res.json(tipo);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al obtener los modelos de equipo" });
    }
};