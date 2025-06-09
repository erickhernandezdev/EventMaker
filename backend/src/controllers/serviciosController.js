import { getServiciosModel } from "../models/servicioModel.js";
import { addServicioModel } from "../models/servicioModel.js";
import { updateServicioModel } from "../models/servicioModel.js";
import { deleteServicioModel } from "../models/servicioModel.js";

// Se encarga de obtener todos los servicios de la base de datos
export const getServiciosController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos de los servicios desde la base de datos
    const servicios = await getServiciosModel();
    // Se envia la respuesta en formato JSON con los datos de los servicios
    res.json(servicios);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener servicios" });
  }
};

// Se encarga de agregar un nuevo servicio a la base de datos
export const addServicioController = async (req, res) => {
  try {
    // Se recibe un objeto con los datos del nuevo servicio
    const datosServicio = req.body;
    // Se llama a la función para agregar el nuevo servicio a la base de datos
    const resultado = await addServicioModel(datosServicio);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al agregar servicio" });
  }
};

// Se encarga de actualizar un servicio en la base de datos
export const updateServicioController = async (req, res) => {
  try {
    // Se recibe el ID del servicio a actualizar y los nuevos datos
    const idServicio = req.params.idServicio;
    const nuevosDatos = req.body;

    // Se llama a la función para actualizar el servicio en la base de datos
    const resultado = await updateServicioModel(idServicio, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "Servicio actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el servicio" });
  }
};

// Se encarga de eliminar un servicio de la base de datos
export const deleteServicioController = async (req, res) => {
  try {
    // Se recibe el ID del servicio a eliminar
    const { idServicio } = req.params;
    // Se llama a la función para eliminar el servicio de la base de datos
    const resultado = await deleteServicioModel(idServicio);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el servicio" });
  }
};
