import { getEquiposModel } from "../models/equipoModel.js";
import { addEquipoModel } from "../models/equipoModel.js";
import { updateEquipoModel } from "../models/equipoModel.js";
import { deleteEquipoModel } from "../models/equipoModel.js";
import { searchEquipoModel } from "../models/equipoModel.js";
import { searchEquipoByFilterModel } from "../models/equipoModel.js";

// Se encarga de obtener todos los Administradores de la base de datos
export const getEquiposController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos de los Administradores desde la base de datos
    const Equipo = await getEquiposModel();
    res.json(Equipo);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener los equipos" }); // error 500(server).
  }
};

// Controlador para búsqueda
export async function searchEquipoController(req, res) {
  const q = (req.query.q || "").toLowerCase();
  try {
    const resultados = await searchEquipoModel(q);
    res.json(resultados);
  } catch (error) {
    console.error("Error en searchEquipoController:", error);
    res.status(500).json({ error: "Error en la busqueda." });
  }
}

// Controlador para el filtrado
export const searchEquipoControllerByFilter = async (req, res) => {
  try {
    const estado = req.query.status;

    console.log(`[Controlador] Filtro recibido: '${estado}' (Tipo: ${typeof estado})`);

    if (!estado) {
      return res.status(400).json({ error: "Debe proporcionar un estado de filtrado." });
    }
    console.log("From Controller", estado);

    const resultado = await searchEquipoByFilterModel(estado);

      ////
    console.log(`[Controlador] Resultado recibido del modelo: ${resultado.length} filas.`);

    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador de filtrado:", error);
    res.status(500).json({ error: "Error al filtrar equipo controlador." });
  }
};


// Se encarga de agregar un nuevo Admin a la base de datos
export const addEquipoController = async (req, res) => {
  try {
    // Se recibe un objeto con los datos del nuevo Admin
    const datosAdmin = req.body;
    // Se llama a la función para agregar el nuevo Admin a la base de datos
    console.log("Solicitud POST recibida");
    const resultado = await addEquipoModel(datosAdmin);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al agregar Equipo" });
  }
};

// Se encarga de actualizar un Admin en la base de datos
export const updateEquipoController = async (req, res) => {
  try {
    // Se recibe el ID del Admin a actualizar y los nuevos datos
    const idEquipo = req.params.idEquipo;
    const nuevosDatos = req.body;

    // Se llama a la función para actualizar el Admin en la base de datos
    const resultado = await updateEquipoModel(idEquipo, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "Equipo actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el Equipo" });
  }
};

// Se encarga de eliminar un Admin de la base de datos
export const deleteEquipoController = async (req, res) => {
  try {
    // Se recibe el ID del Admin a eliminar
    const { idEquipo } = req.params;
    console.log("ID del Equipo a eliminar (estamos en el controlador):", idEquipo);
    // Se llama a la función para eliminar el Admin de la base de datos
    const resultado = await deleteEquipoModel(idEquipo);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el Equipo" });
  }
};
