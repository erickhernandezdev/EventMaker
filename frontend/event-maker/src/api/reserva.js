// Instancia de axios con una configuración base
import axiosInstance from "./axiosInstance";


// Función que  obtiene toda la información necesaria de la base de datos para realizar una reserva.
export async function getSalaInf(idSala) {
  const response = await axiosInstance.get(`/reserva/${idSala}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que obtiene toda las salas disponibles para una fecha
export async function getSalasLibres(idSalaExcluir, fechaInicio, fechaFin) {
  const response = await axiosInstance.get(`/reserva/disponibles/${idSalaExcluir}/${fechaInicio}/${fechaFin}`);
  // Se retornan los datos devueltos por el backend
  return response.data;
}

// Función que se utiliza para realizar una reservación en la base de datos
export async function postRealizarReserva(idPersona, fechaInicio, fechaFinal, salas, servicios, idTipoEvento) {
  const body = {
    idPersona,
    fechaInicio,
    fechaFinal,
    salas,
    servicios,
    idTipoEvento
  };
  const response = await axiosInstance.post(`/reserva/`, body);
  // Se retornan los datos devueltos por el backend
  return response.data;
}