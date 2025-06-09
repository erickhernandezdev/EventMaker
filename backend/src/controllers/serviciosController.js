import { getServiciosModel } from "../models/servicioModel.js";
import { addServicioModel } from "../models/servicioModel.js";
import { updateServicioModel } from "../models/servicioModel.js";
import { deleteServicioModel } from "../models/servicioModel.js";

// Se encarga de obtener todos los centros de la base de datos
export const getServiciosController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos de los centros desde la base de datos
    const servicios = await getServiciosModel();
    // Se envia la respuesta en formato JSON con los datos de los centros
    res.json(servicios);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al obtener servicios" });
  }
};

// Se encarga de agregar un nuevo centro a la base de datos
export const addServicioController = async (req, res) => {
  try {
    // Se recibe un objeto con los datos del nuevo servicio
    const datosServicio = req.body;
    // Se llama a la función para agregar el nuevo centro a la base de datos
    console.log("Solicitud POST recibida");
    console.log("Datos del servicio a agregar:", datosServicio);
    const resultado = await addServicioModel(datosServicio);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(201).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al agregar servicio" });
  }
};

// Se encarga de actualizar un centro en la base de datos
export const updateServicioController = async (req, res) => {
  try {
    // Se recibe el ID del centro a actualizar y los nuevos datos
    const idServicio = req.params.idServicio;
    const nuevosDatos = req.body;

    console.log("ID del servicio a actualizar (estamos en el controlador):", idServicio);
    console.log("Nuevos datos del servicio:", nuevosDatos);

    // Se llama a la función para actualizar el centro en la base de datos
    const resultado = await updateServicioModel(idServicio, nuevosDatos);

    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.json({ mensaje: "Servicio actualizado correctamente", resultado });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al actualizar el servicio" });
  }
};

// Se encarga de eliminar un centro de la base de datos
export const deleteServicioController = async (req, res) => {
  try {
    // Se recibe el ID del centro a eliminar
    const { idServicio } = req.params;
    console.log("ID del servicio a eliminar (estamos en el controlador):", idServicio);
    // Se llama a la función para eliminar el centro de la base de datos
    const resultado = await deleteServicioModel(idServicio);
    // Se envia la respuesta en formato JSON con el mensaje de éxito
    res.status(200).json(resultado);
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error al eliminar el servicio" });
  }
};
