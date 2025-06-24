import {
  getModelosEquipo,
  addModeloModel,
  deleteModeloModel,
  updateModeloModel,
  searchModelosModel,
  filterModelosModel
} from "../models/modeloEquipoModel.js";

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

// Se encarga de eliminar el modelo de la base de datos
export const deleteModeloController = async (req, res) => {
  try {
    // Se recibe el ID a eliminar
    const { idModeloEquipo } = req.params;
    // Se llama a la función para eliminar el modelo de la base de datos
    const resultado = await deleteModeloModel(idModeloEquipo);
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el modelo de equipo" });
  }
};

// Se encarga de actualizar el modelo en la base de datos
export const updateModeloController = async (req, res) => {
  try {
    // Se recibe el ID del modelo de equipo a actualizar y los nuevos datos
    const idModeloEquipo = req.params.idModeloEquipo;
    const nuevosDatos = req.body;

    // Se llama a la función para actualizar en la base de datos
    const resultado = await updateModeloModel(idModeloEquipo, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "Modelo de equipo actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el Tipo de equipo" });
  }
};

// Controlador para búsqueda de modelos
export async function searchModeloController(req, res) {
  const q = (req.query.q || "").toLowerCase();
  try {
    const resultados = await searchModelosModel(q);
    res.json(resultados);
  } catch (error) {
    console.error("Error al buscar el modelo: ", error);
    res.status(500).json({ error: "Error en la busqueda." });
  }
}

// Controlador para el filtrado de los modelos de equipo
export const filterModeloController = async (req, res) => {
  try {
    const estado = req.query.status;
    if (!estado) {
      return res
        .status(400)
        .json({ error: "Debe proporcionar un orden de filtrado." });
    }
    const resultado = await filterModelosModel(estado);
    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador de filtrado para modelos de equipo:", error);
    res.status(500).json({ error: "Error al filtrar el modelo de equipo." });
  }
};

