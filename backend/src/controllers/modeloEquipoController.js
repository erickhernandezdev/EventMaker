import { getModelosEquipo, addModeloModel } from "../models/modeloEquipoModel.js";

// Se encarga de obtener todos los modelos de equipo de la base de datos
export const getModeloController = async (req, res) => {
    try {
        // Llamamos a la función para obtener los datos desde la base de datos
        const tipo = await getModelosEquipo();
        // Se envia la respuesta en formato JSON con los datos
        res.json(tipo);
    } catch (error) {
        console.error("Error en el controlador: ", error);
        res.status(500).json({ error: "Error al obtener los modelos de equipo" });
    }
};


// Se encarga de agregar un nuevo modelo de equipo a la base de datos
export const addModeloController = async (req, res) => {
    try {
        // Se recibe un objeto con los datos del nuevo Tipo de equipo
        const datosModelo = req.body;
        // Se llama a la función para agregar el nuevo modelo a la base de datos
        const resultado = await addModeloModel(datosModelo);
        // Se envía la respuesta en formato JSON con el mensaje de éxito
        res.status(201).json(resultado);
    } catch (error) {
        console.error("Error en el controlador: ", error);
        res.status(500).json({ error: "Error al agregar modelo de equipo" });
    }
};
