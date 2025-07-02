import { getTiposEventosModel } from "../models/tipoEventoModel.js";
import { addTipoEventoModel } from "../models/tipoEventoModel.js";
import { updateTipoEventoModel } from "../models/tipoEventoModel.js";
import { deleteTipoEventoModel } from "../models/tipoEventoModel.js";
import { searchTipoEventoModel } from "../models/tipoEventoModel.js";
import { searchTipoEventoByFilterModel } from "../models/tipoEventoModel.js";

// Se encarga de obtener todos los TiposEventos de la base de datos
export const getTiposEventosController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos de los TiposEventos desde la base de datos
    const tiposEventos = await getTiposEventosModel();
    // Se envia la respuesta en formato JSON con los datos de los TiposEventos
    res.json(tiposEventos);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener TiposEventos" });
  }
};

// Se encarga de agregar un nuevo TipoEvento a la base de datos
export const addTipoEventoController = async (req, res) => {
  try {
    // Se recibe un objeto con los datos del nuevo TipoEvento
    const datosTipoEvento = req.body;
    // Se llama a la función para agregar el nuevo TipoEvento a la base de datos
    const resultado = await addTipoEventoModel(datosTipoEvento);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al agregar TipoEvento" });
  }
};

// Se encarga de actualizar un TipoEvento en la base de datos
export const updateTipoEventoController = async (req, res) => {
  try {
    // Se recibe el ID del TipoEvento a actualizar y los nuevos datos
    const idTipoEvento = req.params.idTipoEvento;
    const nuevosDatos = req.body;

    // Se llama a la función para actualizar el TipoEvento en la base de datos
    const resultado = await updateTipoEventoModel(idTipoEvento, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "TipoEvento actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el TipoEvento" });
  }
};

// Se encarga de eliminar un TipoEvento de la base de datos
export const deleteTipoEventoController = async (req, res) => {
  try {
    // Se recibe el ID del TipoEvento a eliminar
    const { idTipoEvento } = req.params;
    // Se llama a la función para eliminar el TipoEvento de la base de datos
    const resultado = await deleteTipoEventoModel(idTipoEvento);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el TipoEvento" });
  }
};

// Controlador para búsqueda
export async function searchTipoEventoController(req, res) {
  const q = (req.query.q || "").toLowerCase();
  try {
    const resultados = await searchTipoEventoModel(q);
    res.json(resultados);
  } catch (error) {
    console.error("Error en searchTipoEventoController:", error);
    res.status(500).json({ error: "Error en la busqueda." });
  }
}

// Controlador para el filtrado
export const searchTipoEventoControllerByFilter = async (req, res) => {
  try {
    const estado = req.query.status;

    ////
    console.log(
      `[Controlador] Filtro recibido: '${estado}' (Tipo: ${typeof estado})`
    );

    if (!estado) {
      return res
        .status(400)
        .json({ error: "Debe proporcionar un estado de filtrado." });
    }
    console.log("From Controller", estado);

    const resultado = await searchTipoEventoByFilterModel(estado);

    ////
    console.log(
      `[Controlador] Resultado recibido del modelo: ${resultado.length} filas.`
    );

    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador de filtrado:", error);
    res.status(500).json({ error: "Error al filtrar TiposEventos controlador." });
  }
};
