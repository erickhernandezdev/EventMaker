import { getCentrosModel } from "../models/centroModel.js";
import { addCentroModel } from "../models/centroModel.js";
import { updateCentroModel } from "../models/centroModel.js";
import { deleteCentroModel } from "../models/centroModel.js";

// Se encarga de obtener todos los centros de la base de datos
export const getCentrosController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos de los centros desde la base de datos
    const centros = await getCentrosModel();
    // Se envia la respuesta en formato JSON con los datos de los centros
    res.json(centros);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener centros" });
  }
};

// Se encarga de agregar un nuevo centro a la base de datos
export const addCentroController = async (req, res) => {
  try {
    // Se recibe un objeto con los datos del nuevo centro
    const datosCentro = req.body;
    // Se llama a la función para agregar el nuevo centro a la base de datos
    console.log("Solicitud POST recibida");
    const resultado = await addCentroModel(datosCentro);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al agregar centro" });
  }
};

// Se encarga de actualizar un centro en la base de datos
export const updateCentroController = async (req, res) => {
  try {
    // Se recibe el ID del centro a actualizar y los nuevos datos
    const idCentro = req.params.idCentro;
    const nuevosDatos = req.body;

    // Se llama a la función para actualizar el centro en la base de datos
    const resultado = await updateCentroModel(idCentro, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "Centro actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el centro" });
  }
};

// Se encarga de eliminar un centro de la base de datos
export const deleteCentroController = async (req, res) => {
  try {
    // Se recibe el ID del centro a eliminar
    const { idCentro } = req.params;
    console.log("ID del centro a eliminar (estamos en el controlador):", idCentro);
    // Se llama a la función para eliminar el centro de la base de datos
    const resultado = await deleteCentroModel(idCentro);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el centro" });
  }
};
