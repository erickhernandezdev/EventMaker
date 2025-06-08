import { getAdminsModel } from "../models/adminModel.js";
import { addAdminModel } from "../models/adminModel.js";
import { updateAdminModel } from "../models/adminModel.js";
import { deleteAdminModel } from "../models/adminModel.js";
import { searchAdminsModel } from "../models/adminModel.js";
import { searchAdminsByFilterModel } from "../models/adminModel.js";

// Se encarga de obtener todos los Administradores de la base de datos
export const getAdminsController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos de los Administradores desde la base de datos
    const Admin = await getAdminsModel();
    // Se envia la respuesta en formato JSON con los datos de los Admins
    res.json(Admin);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener los administradores" }); // error 500(server).
  }
};

// Controlador para búsqueda
export async function searchAdminController(req, res) {
  const q = (req.query.q || "").toLowerCase();
  try {
    const resultados = await searchAdminsModel(q);
    res.json(resultados);
  } catch (error) {
    console.error("Error en searchAdminController:", error);
    res.status(500).json({ error: "Error en la busqueda." });
  }
}

// Controlador para el filtrado
export const searchAdminControllerByFilter = async (req, res) => {
  try {
    const estado = req.query.status;

      ////
    console.log(`[Controlador] Filtro recibido: '${estado}' (Tipo: ${typeof estado})`);

    if (!estado) {
      return res.status(400).json({ error: "Debe proporcionar un estado de filtrado." });
    }
    console.log("From Controller", estado);

    const resultado = await searchAdminsByFilterModel(estado);

      ////
    console.log(`[Controlador] Resultado recibido del modelo: ${resultado.length} filas.`);

    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador de filtrado:", error);
    res.status(500).json({ error: "Error al filtrar administradores controlador." });
  }
};


// Se encarga de agregar un nuevo Admin a la base de datos
export const addAdminController = async (req, res) => {
  try {
    // Se recibe un objeto con los datos del nuevo Admin
    const datosAdmin = req.body;
    // Se llama a la función para agregar el nuevo Admin a la base de datos
    console.log("Solicitud POST recibida");
    const resultado = await addAdminModel(datosAdmin);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al agregar Administrador" });
  }
};

// Se encarga de actualizar un Admin en la base de datos
export const updateAdminController = async (req, res) => {
  try {
    // Se recibe el ID del Admin a actualizar y los nuevos datos
    const idAdmin = req.params.idAdmin;
    const nuevosDatos = req.body;

    // Se llama a la función para actualizar el Admin en la base de datos
    const resultado = await updateAdminModel(idAdmin, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "Admin actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el Admin" });
  }
};

// Se encarga de eliminar un Admin de la base de datos
export const deleteAdminController = async (req, res) => {
  try {
    // Se recibe el ID del Admin a eliminar
    const { idAdmin } = req.params;
    console.log("ID del Admin a eliminar (estamos en el controlador):", idAdmin);
    // Se llama a la función para eliminar el Admin de la base de datos
    const resultado = await deleteAdminModel(idAdmin);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el Admin" });
  }
};
