import { getTiposServiciosModel } from "../models/tiposServiciosModel.js";
import { addTiposServiciosModel } from "../models/tiposServiciosModel.js";
import { updateTiposServiciosModel } from "../models/tiposServiciosModel.js";
import { deleteTiposServiciosModel } from "../models/tiposServiciosModel.js";
import { searchTiposServiciosModel } from "../models/tiposServiciosModel.js";
import { searchTiposServiciosByFilterModel } from "../models/tiposServiciosModel.js";
// Se encarga de obtener todas los tipos de servicios de la base de datos
export const getTiposServiciosController = async (req, res) => {
    try {
        // Llamamos a la función para obtener los datos de los tipos de servicios desde la base de datos
        const tipos_servicios = await getTiposServiciosModel();
        // Se envia la respuesta en formato JSON con los datos de los tipos de servicios
        res.json(tipos_servicios);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al obtener tipos de servicios" });
    }
};

// Se encarga de agregar un nuevo tipo de servicios a la base de datos
export const addTiposServiciosController = async (req, res) => {
    try {
        // Se recibe un objeto con los datos del nuevo tipo de servicio
        const datosTipoServicio = req.body;
        // Se llama a la función para agregar el nuevo tipo de servicio a la base de datos
        console.log("Solicitud POST recibida");
        const resultado = await addTiposServiciosModel(datosTipoServicio);
        // Se envia la respuesta en formato JSON con el mensaje de éxito
        res.status(201).json(resultado);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al agregar el tipo de servicio." });
    }
};

// Se encarga de actualizar un Tipo de Servicio en la base de datos
export const updateTiposServiciosController = async (req, res) => {
    try {
        console.log(req.params.idTipoServicio);
        // Se recibe el ID del tipo de servicio a actualizar y los nuevos datos
        const idTipoServicio = req.params.idTipoServicio;
        const nuevosDatos = req.body;

        // Se llama a la función para actualizar el tipo de servicio en la base de datos
        const resultado = await updateTiposServiciosModel(idTipoServicio, nuevosDatos);

        // Se envia la respuesta en formato JSON con el mensaje de éxito
        res.json({ mensaje: "Tipo de Servicio actualizado correctamente", resultado });
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al actualizar el tipo de servicio." });
    }
};

// Se encarga de eliminar un Tipo de Servicio de la base de datos
export const deleteTiposServiciosController = async (req, res) => {
    try {
        // Se recibe el ID del Tipo de Servicio a eliminar.
        const { idTipoServicio } = req.params;
        console.log("ID del tipo de servicio a eliminar (estamos en el controlador):", idTipoServicio);
        // Se llama a la función para eliminar el tipo de servicio de la base de datos
        const resultado = await deleteTiposServiciosModel(idTipoServicio);
        // Se envia la respuesta en formato JSON con el mensaje de éxito
        res.status(200).json(resultado);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al eliminar el tipo de servicio." });
    }
};

// Controlador para búsqueda
export async function searchTiposServiciosController(req, res) {
    const q = (req.query.q || "").toLowerCase();
    try {
        const resultados = await searchTiposServiciosModel(q);
        res.json(resultados);
    } catch (error) {
        console.error("Error en searchTiposServiciosController:", error);
        res.status(500).json({ error: "Error en la busqueda." });
    }
}

// Controlador para el filtrado
export const searchTiposServiciosControllerByFilter = async (req, res) => {
    try {
        const estado = req.query.status;

        ////
        console.log(`[Controlador] Filtro recibido: '${estado}' (Tipo: ${typeof estado})`);

        if (!estado) {
            return res.status(400).json({ error: "Debe proporcionar un estado de filtrado." });
        }
        console.log("From Controller", estado);

        const resultado = await searchTiposServiciosByFilterModel(estado);

        ////
        console.log(`[Controlador] Resultado recibido del modelo: ${resultado.length} filas.`);

        res.json(resultado);
    } catch (error) {
        console.error("Error en el controlador de filtrado:", error);
        res.status(500).json({ error: "Error al filtrar tipo servicio controlador." });
    }
};