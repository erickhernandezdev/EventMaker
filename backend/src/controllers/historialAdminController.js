import { getHistorialAdminModel } from "../models/historialAdminModel.js";
import { deleteHistorialAdminModel } from "../models/historialAdminModel.js";
import { searchHistorialAdminModel } from "../models/historialAdminModel.js";
import { searchHistorialAdminByFilterModel } from "../models/historialAdminModel.js";

// Se encarga de obtener todos los tipos de equipo de la base de datos
export const getHistorialAdminController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos desde la base de datos
    const reservaciones = await getHistorialAdminModel();
    // Se envia la respuesta en formato JSON con los datos
    res.json(reservaciones);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener los tipos de equipo" }); // error 500(server).
  }
};

/*
// Se encarga de eliminar de la base de datos
export const deleteHistorialAdminController = async (req, res) => {
  try {
    // Se recibe el ID a eliminar
    const { idReservacion } = req.params;
    console.log("ID de la reservacion a eliminar (estamos en el controlador):", idReservacion);
    if (isNaN(idReservacion)) {
      return res.status(400).json({ error: "ID de reservacion invalido" });
    }
    // Se llama a la función para eliminar el Tipo de equipo de la base de datos
    const resultado = await deleteHistorialAdminModel(idReservacion);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar la reserva del cliente desde el historial" });
  }
};

// Controlador para búsqueda
export async function searchHistorialAdminController(req, res) {
  const q = (req.query.q || "").toLowerCase();
  try {
    const resultados = await searchHistorialAdminModel(q);
    res.json(resultados);
  } catch (error) {
    console.error("Error en searchHistorialAdminController:", error);
    res.status(500).json({ error: "Error en la busqueda." });
  }
}

// Controlador para el filtrado
export const searchHistorialAdminControllerByFilter = async (req, res) => {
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
    console.log("From Controller historial admin", estado);

    const resultado = await searchHistorialAdminByFilterModel(estado);

    ////
    console.log(
      `[Controlador] Resultado recibido del modelo: ${resultado.length} filas.`
    );

    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador de filtrado:", error);
    res.status(500).json({ error: "Error al filtrar historial admin controlador." });
  }
};*/
