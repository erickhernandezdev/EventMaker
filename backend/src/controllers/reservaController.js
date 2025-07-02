import {
  getSalaInfModel,
  getSalasLibresModel,
  realizarReservaModel,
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

// Se encarga de solicitar las salas libres en una fecha en especifico 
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

// Se encarga de solicitar la realización de la reserva
export const realizarReservaController = async (req, res) => {
  try {
    // Tomar los siguientes datos como ejemplo del formato de los datos que debería estar contenido en el body

    /*
    const datosSimulados = {
      idPersona: 1,
      fechaInicio: new Date('2025-12-14T09:00:00'),  // Asegúrate que esté disponible la sala
      fechaFinal: new Date('2025-12-14T12:00:00'),
      salas: [
        { ID_SALA: 87 },
        { ID_SALA: 88 }
      ],
      servicios: [
        { ID_SERVICIO: 16, CANTIDAD: 1 },
        { ID_SERVICIO: 19, CANTIDAD: 1 }
      ],
      idTipoEvento: 2
    };
    */
    const {
      idPersona,
      fechaInicio,
      fechaFinal,
      salas,
      servicios,
      idTipoEvento
    } = req.body;
    console.log(req.body);
    // llamamos al modelo 
    const resultado = await realizarReservaModel({
      idPersona,
      fechaInicio: new Date(fechaInicio),
      fechaFinal: new Date(fechaFinal),
      salas, servicios, idTipoEvento
    });
    // Resultado siempre es `true` cuando se realiza la reserva, en caso contraría lanza una excepción 
    res.json(resultado);
  } catch (error) {
    console.error("Error en el controlador: ", error);
    res.status(500).json({ error: "Error al realizar la reservación." });
  }
};