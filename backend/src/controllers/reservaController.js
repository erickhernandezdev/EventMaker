import {
  getSalaInfModel,
  getSalasLibresModel,
} from "../models/reservaModel.js";

// Se encarga de obtener toda la información necesaria de una sala para realizar una reserva
export const getSalaInfController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos desde la base de datos
    const { idSala } = req.params;
    const resultado = await getSalaInfModel(idSala);
    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador: ", error);
    res.status(500).json({ error: "Error al obtener los datos de reservación de la sala." });
  }
};

export const getSalasLibresController = async (req, res) => {
  try {
    // Llamamos a la función para obtener los datos desde la base de datos
    const { idSala, inicio, fin } = req.params;
    const resultado = await getSalasLibresModel(idSala, inicio, fin);
    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador: ", error);
    res.status(500).json({ error: "Error al obtener los datos de salas libres." });
  }
};