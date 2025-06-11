import { getTipoModel } from "../models/tipoEquipoModel.js";
import { addTipoModel } from "../models/tipoEquipoModel.js";
import { updateTipoModel } from "../models/tipoEquipoModel.js";
import { deleteTipoModel } from "../models/tipoEquipoModel.js";
import { searchTiposModel } from "../models/tipoEquipoModel.js";
import { searchTipoByFilterModel } from "../models/tipoEquipoModel.js";

// Se encarga de obtener todos los tipos de equipo de la base de datos
export const getTipoController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos desde la base de datos
    const tipo = await getTipoModel();
    // Se envia la respuesta en formato JSON con los datos
    res.json(tipo);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener los tipos de equipo" }); // error 500(server).
  }
};

// Se encarga de agregar un nuevo Tipo a la base de datos
export const addTipoController = async (req, res) => {
  try {
    // Se recibe un objeto con los datos del nuevo Tipo de equipo
    const datosTipo = req.body;
    // Se llama a la función para agregar el nuevo Tipo a la base de datos
    console.log("Solicitud POST recibida");
    const resultado = await addTipoModel(datosTipo);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al agregar Tipo de equipo" });
  }
};

// Se encarga de actualizar en la base de datos
export const updateTipoController = async (req, res) => {
  try {
    // Se recibe el ID del Tipo de equipo a actualizar y los nuevos datos
    const idTipoEquipo = req.params.idTipoEquipo;
    const nuevosDatos = req.body;

    // Se llama a la función para actualizar en la base de datos
    const resultado = await updateTipoModel(idTipoEquipo, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "Tipo de equipo actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el Tipo de equipo" });
  }
};

// Se encarga de eliminar de la base de datos
export const deleteTipoController = async (req, res) => {
  try {
    // Se recibe el ID a eliminar
    const { idTipoEquipo } = req.params;
    console.log("ID del Tipo de equipo a eliminar (estamos en el controlador):", idTipoEquipo);
    // Se llama a la función para eliminar el Tipo de equipo de la base de datos
    const resultado = await deleteTipoModel(idTipoEquipo);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el Tipo de equipo" });
  }
};

// Controlador para búsqueda
export async function searchTipoController(req, res) {
  const q = (req.query.q || "").toLowerCase();
  try {
    const resultados = await searchTiposModel(q);
    res.json(resultados);
  } catch (error) {
    console.error("Error en searchTipoController:", error);
    res.status(500).json({ error: "Error en la busqueda." });
  }
}

// Controlador para el filtrado
export const searchTipoControllerByFilter = async (req, res) => {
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

    const resultado = await searchTipoByFilterModel(estado);

    ////
    console.log(
      `[Controlador] Resultado recibido del modelo: ${resultado.length} filas.`
    );

    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador de filtrado:", error);
    res.status(500).json({ error: "Error al filtrar tipo equipo controlador." });
  }
};
