import { getSalasModel } from "../models/salaModel.js";
import { addSalaModel } from "../models/salaModel.js";
import { updateSalaModel } from "../models/salaModel.js";
import { deleteSalaModel } from "../models/salaModel.js";
import { searchSalasModel } from "../models/salaModel.js";
import { searchSalasByFilterModel } from "../models/salaModel.js";

// Se encarga de obtener todas las salas de la base de datos
export const getSalasController = async (req, res) => {
    try {
        // Llamamos a la función para obtener los datos de las salas desde la base de datos
        const salas = await getSalasModel();
        // Se envia la respuesta en formato JSON con los datos de las salas
        res.json(salas);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al obtener salas" });
    }
};

// Se encarga de agregar una nueva sala a la base de datos
export const addSalaController = async (req, res) => {
    try {
        // Se recibe un objeto con los datos de la nueva sala
        const datosSala = req.body;
        // Se llama a la función para agregar la nueva sala a la base de datos
        console.log("Solicitud POST recibida");
        const resultado = await addSalaModel(datosSala);
        // Se envia la respuesta en formato JSON con el mensaje de éxito
        res.status(201).json(resultado);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al agregar sala" });
    }
};

// Se encarga de actualizar una sala en la base de datos
export const updateSalaController = async (req, res) => {
    try {
        // Se recibe el ID de la sala a actualizar y los nuevos datos
        const idSala = req.params.idSala;
        const nuevosDatos = req.body;

        // Se llama a la función para actualizar la sala en la base de datos
        const resultado = await updateSalaModel(idSala, nuevosDatos);

        // Se envia la respuesta en formato JSON con el mensaje de éxito
        res.json({ mensaje: "Sala actualizado correctamente", resultado });
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al actualizar la sala" });
    }
};

// Se encarga de eliminar una sala de la base de datos
export const deleteSalaController = async (req, res) => {
    try {
        // Se recibe el ID de la sala a eliminar
        const { idSala } = req.params;
        console.log("ID de la sala a eliminar (estamos en el controlador):", idSala);
        // Se llama a la función para eliminar la sala de la base de datos
        const resultado = await deleteSalaModel(idSala);
        // Se envia la respuesta en formato JSON con el mensaje de éxito
        res.status(200).json(resultado);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al eliminar la sala" });
    }
};


// Controlador para búsqueda
export async function searchSalaController(req, res) {
    const q = (req.query.q || "").toLowerCase();
    try {
        const resultados = await searchSalasModel(q);
        res.json(resultados);
    } catch (error) {
        console.error("Error en searchSalaController:", error);
        res.status(500).json({ error: "Error en la busqueda." });
    }
}

// Controlador para el filtrado
export const searchSalaControllerByFilter = async (req, res) => {
    try {
        const estado = req.query.status;

        ////
        console.log(`[Controlador] Filtro recibido: '${estado}' (Tipo: ${typeof estado})`);

        if (!estado) {
            return res.status(400).json({ error: "Debe proporcionar un estado de filtrado." });
        }
        console.log("From Controller", estado);

        const resultado = await searchSalasByFilterModel(estado);

        ////
        console.log(`[Controlador] Resultado recibido del modelo: ${resultado.length} filas.`);

        res.json(resultado);
    } catch (error) {
        console.error("Error en el controlador de filtrado:", error);
        res.status(500).json({ error: "Error al filtrar salas controlador." });
    }
};